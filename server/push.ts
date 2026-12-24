import { createPrivateKey, generateKeyPairSync, sign } from "node:crypto";

/** Chaves que identificam este servidor nos serviços de notificação (VAPID, RFC 8292). */
export type PushKeys = { publicKey: string; privateJwk: string };

/** Envia um aviso sem conteúdo; o app monta o texto. Devolve o status do serviço. */
export type SendPush = (endpoint: string, headers: Record<string, string>) => Promise<number>;

const HOURS_12 = 12 * 60 * 60;

/** Serviços dos navegadores. Aceitar só eles impede usar o servidor para chamar outros endereços. */
const PUSH_HOSTS = [
  /^fcm\.googleapis\.com$/,
  /(^|\.)push\.services\.mozilla\.com$/,
  /(^|\.)notify\.windows\.com$/,
  /(^|\.)push\.apple\.com$/,
];

export function isPushEndpoint(endpoint: string) {
  try {
    const { protocol, hostname, port, username } = new URL(endpoint);
    return protocol === "https:" && !port && !username && PUSH_HOSTS.some(host => host.test(hostname));
  } catch {
    return false;
  }
}

export function createPushKeys(): PushKeys {
  const { privateKey } = generateKeyPairSync("ec", { namedCurve: "P-256" });
  const jwk = privateKey.export({ format: "jwk" });
  const point = Buffer.concat([Buffer.from([4]), Buffer.from(jwk.x!, "base64url"), Buffer.from(jwk.y!, "base64url")]);
  return { publicKey: point.toString("base64url"), privateJwk: JSON.stringify(jwk) };
}

const encode = (value: object) => Buffer.from(JSON.stringify(value)).toString("base64url");

/** `contact` é o endereço do jogo: o serviço de notificação exige um para falar com o responsável. */
export function getPushHeaders(endpoint: string, { publicKey, privateJwk }: PushKeys, contact: string) {
  const unsigned = `${encode({ typ: "JWT", alg: "ES256" })}.${encode({
    aud: new URL(endpoint).origin,
    exp: Math.floor(Date.now() / 1000) + HOURS_12,
    sub: contact,
  })}`;
  const key = createPrivateKey({ key: JSON.parse(privateJwk), format: "jwk" });
  const signature = sign("sha256", Buffer.from(unsigned), { key, dsaEncoding: "ieee-p1363" });
  return {
    Authorization: `vapid t=${unsigned}.${signature.toString("base64url")}, k=${publicKey}`,
    // celular desligado: ainda vale entregar nas próximas 3 horas
    TTL: String(3 * 60 * 60),
    Urgency: "normal",
  };
}

export const sendPush: SendPush = async (endpoint, headers) => {
  const response = await fetch(endpoint, {
    method: "POST", headers, redirect: "error", signal: AbortSignal.timeout(10_000),
  });
  return response.status;
};

/** Dia (YYYY-MM-DD) e hora em um fuso, ou null se o fuso não existir. */
export function getLocalTime(timezone: string, now: number) {
  try {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: timezone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23",
    }).formatToParts(now);
    const get = (type: string) => parts.find(part => part.type === type)?.value ?? "";
    return { day: `${get("year")}-${get("month")}-${get("day")}`, hour: Number(get("hour")) };
  } catch {
    return null;
  }
}
