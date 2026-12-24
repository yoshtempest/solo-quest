import { createContext, useContext } from "react";
import type { User } from "@/services/user";

interface UserContextData {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  deleteAccount: (password: string) => Promise<void>;
}

export const UserContext = createContext<UserContextData>({} as UserContextData);

export function useUser() {
  return useContext(UserContext);
}
