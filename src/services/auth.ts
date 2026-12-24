import { apiFetch } from "./api";

interface LoginResponse {
  token: string;
}

export async function login(email: string, password: string) {
  const { token } = await apiFetch<LoginResponse>("/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  localStorage.setItem("token", token);
}

export async function register(
  email: string,
  username: string,
  password: string
) {
  await apiFetch<object>("/register", {
    method: "POST",
    body: JSON.stringify({ email, username, password }),
  });
}

/** Sai do aparelho mesmo sem conexão; nesse caso a sessão vence sozinha no servidor. */
export async function logout() {
  const ended = apiFetch<void>("/logout", { method: "POST" }).catch(() => undefined);
  localStorage.removeItem("token");
  await ended;
}

export const hasSession = () => localStorage.getItem("token") !== null;
