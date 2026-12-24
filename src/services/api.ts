// sem endereço configurado, o app publicado funciona só com o progresso do aparelho
const BASE_URL: string | undefined =
  import.meta.env.VITE_API_URL || (import.meta.env.DEV ? "http://localhost:3000" : undefined);

/** Falso quando esta versão do app foi publicada sem servidor de contas. */
export const hasAccounts = Boolean(BASE_URL);

export class ApiError extends Error {
  /** 0 quando o servidor não respondeu. */
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  if (!BASE_URL) throw new ApiError(0, "Contas indisponíveis nesta versão do app");

  const token = localStorage.getItem("token");
  let response: Response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
    });
  } catch {
    throw new ApiError(0, "Sem conexão com o servidor. Tente de novo mais tarde");
  }

  const body = response.status === 204 ? undefined : await response.json().catch(() => undefined);
  if (!response.ok) {
    throw new ApiError(response.status, body?.message ?? "O servidor não conseguiu responder");
  }
  return body as T;
}
