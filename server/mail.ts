export type Mail = { to: string; subject: string; text: string };
export type SendMail = (mail: Mail) => Promise<void>;

/** Envia pela API HTTP do Resend (https://resend.com). */
export function createMailer(apiKey: string, from: string): SendMail {
  return async mail => {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, ...mail }),
      signal: AbortSignal.timeout(10_000),
    });
    // sem o corpo da resposta: ele pode repetir o e-mail do jogador no log
    if (!response.ok) throw new Error(`O serviço de e-mail respondeu ${response.status}`);
  };
}
