import { useEffect } from "react";
import { UserContext } from "@/hooks/useUser";
import { usePersistentState } from "@/hooks/usePersistentState";
import { ApiError } from "@/services/api";
import * as auth from "@/services/auth";
import { cancelPush } from "@/services/push";
import { forgetSync } from "@/services/progress";
import { getCurrentUser, type User } from "@/services/user";

export function UserProvider({ children }: { children: React.ReactNode }) {
  // guardado no aparelho para o jogador continuar na conta quando estiver offline
  const [user, setUser] = usePersistentState<User | null>("user", null);

  useEffect(() => {
    if (!auth.hasSession()) return;
    getCurrentUser().then(setUser).catch(error => {
      if (error instanceof ApiError && error.status === 401) {
        localStorage.removeItem("token");
        setUser(null);
      }
    });
  }, [setUser]);

  async function login(email: string, password: string) {
    await auth.login(email, password);
    setUser(await getCurrentUser());
  }

  function logout() {
    // o lembrete desta conta não deve continuar chegando aqui
    void cancelPush();
    void auth.logout();
    setUser(null);
  }

  async function deleteAccount(password: string) {
    await auth.deleteAccount(password);
    void cancelPush();
    forgetSync();
    setUser(null);
  }

  return (
    <UserContext.Provider value={{ user, login, logout, deleteAccount }}>
      {children}
    </UserContext.Provider>
  );
}
