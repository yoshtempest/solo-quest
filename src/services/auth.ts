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

export async function requestPasswordReset(email: string) {
  await apiFetch<void>("/password/forgot", { method: "POST", body: JSON.stringify({ email }) });
}

export async function resetPassword(token: string, password: string) {
  await apiFetch<void>("/password/reset", { method: "POST", body: JSON.stringify({ token, password }) });
}

/** Apaga a conta. O progresso deste aparelho continua nele. */
export async function deleteAccount(password: string) {
  await apiFetch<void>("/user", { method: "DELETE", body: JSON.stringify({ password }) });
  localStorage.removeItem("token");
}
