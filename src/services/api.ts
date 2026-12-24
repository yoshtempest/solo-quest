// sem endereço configurado, o app publicado funciona só com o progresso do aparelho
const BASE_URL: string | undefined =
  import.meta.env.VITE_API_URL || (import.meta.env.DEV ? "http://localhost:3000" : undefined);

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  if (!BASE_URL) throw new Error("API não configurada");

  const token = localStorage.getItem("token");

  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return response.json();
}
