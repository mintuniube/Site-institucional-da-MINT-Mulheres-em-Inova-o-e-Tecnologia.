import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { api, tokenStore, type User } from "./api";

type RegisterInput = { name: string; email: string; password: string; profile?: string; interests: string[] };

type AuthContextValue = {
  user: User | null;
  ready: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (input: RegisterInput) => Promise<User>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!tokenStore.get()) {
      setReady(true);
      return;
    }
    api<{ user: User }>("/auth/me", { auth: true })
      .then(({ user }) => setUser(user))
      .catch(() => tokenStore.set(null))
      .finally(() => setReady(true));
  }, []);

  const handleSession = useCallback(({ token, user }: { token: string; user: User }) => {
    tokenStore.set(token);
    setUser(user);
    return user;
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      ready,
      login: (email, password) =>
        api<{ token: string; user: User }>("/auth/login", { method: "POST", body: { email, password } }).then(handleSession),
      register: (input) =>
        api<{ token: string; user: User }>("/auth/register", { method: "POST", body: input }).then(handleSession),
      logout: () => {
        tokenStore.set(null);
        setUser(null);
      },
    }),
    [user, ready, handleSession],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth precisa estar dentro de <AuthProvider>");
  return ctx;
}
