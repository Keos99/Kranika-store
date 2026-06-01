"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { StoredOrder, User } from "@/types";

/**
 * ⚠️  ДЕМОНСТРАЦИОННАЯ авторизация на localStorage.
 *  Подходит для витрины и прототипа. Для продакшена замените методы
 *  ниже на запросы к вашему API (БД, хеширование паролей, httpOnly-cookie).
 *  Контракт (login/register/logout/updateUser/orders) менять не нужно —
 *  компоненты продолжат работать.
 */

const USERS_KEY = "kranika_users";
const SESSION_KEY = "kranika_session";
const ordersKey = (email: string) => `kranika_orders_${email.toLowerCase()}`;

interface StoredUser extends User {
  password: string;
}

interface AuthContextValue {
  user: User | null;
  hydrated: boolean;
  orders: StoredOrder[];
  register: (data: { name: string; email: string; password: string }) => { ok: boolean; error?: string };
  login: (data: { email: string; password: string }) => { ok: boolean; error?: string };
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
  addOrder: (order: StoredOrder) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function readUsers(): Record<string, StoredUser> {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) ?? "{}");
  } catch {
    return {};
  }
}

function writeUsers(users: Record<string, StoredUser>) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function readOrders(email: string): StoredOrder[] {
  try {
    return JSON.parse(localStorage.getItem(ordersKey(email)) ?? "[]");
  } catch {
    return [];
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<StoredOrder[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const email = localStorage.getItem(SESSION_KEY);
      if (email) {
        const users = readUsers();
        const stored = users[email.toLowerCase()];
        if (stored) {
          const { password: _pw, ...safe } = stored;
          setUser(safe);
          setOrders(readOrders(email));
        }
      }
    } catch {
      /* нет доступа к storage — гость */
    }
    setHydrated(true);
  }, []);

  const register = useCallback(
    ({ name, email, password }: { name: string; email: string; password: string }) => {
      const key = email.trim().toLowerCase();
      const users = readUsers();
      if (users[key]) {
        return { ok: false, error: "Пользователь с таким e-mail уже зарегистрирован." };
      }
      const newUser: StoredUser = { name: name.trim(), email: key, password };
      users[key] = newUser;
      writeUsers(users);
      localStorage.setItem(SESSION_KEY, key);
      const { password: _pw, ...safe } = newUser;
      setUser(safe);
      setOrders([]);
      return { ok: true };
    },
    [],
  );

  const login = useCallback(({ email, password }: { email: string; password: string }) => {
    const key = email.trim().toLowerCase();
    const users = readUsers();
    const stored = users[key];
    if (!stored || stored.password !== password) {
      return { ok: false, error: "Неверный e-mail или пароль." };
    }
    localStorage.setItem(SESSION_KEY, key);
    const { password: _pw, ...safe } = stored;
    setUser(safe);
    setOrders(readOrders(key));
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
    setOrders([]);
  }, []);

  const updateUser = useCallback(
    (data: Partial<User>) => {
      if (!user) return;
      const users = readUsers();
      const key = user.email.toLowerCase();
      const stored = users[key];
      if (!stored) return;
      const updated: StoredUser = { ...stored, ...data, email: key };
      users[key] = updated;
      writeUsers(users);
      const { password: _pw, ...safe } = updated;
      setUser(safe);
    },
    [user],
  );

  const addOrder = useCallback(
    (order: StoredOrder) => {
      if (!user) return;
      const key = user.email.toLowerCase();
      const next = [order, ...readOrders(key)];
      localStorage.setItem(ordersKey(key), JSON.stringify(next));
      setOrders(next);
    },
    [user],
  );

  const value: AuthContextValue = {
    user,
    hydrated,
    orders,
    register,
    login,
    logout,
    updateUser,
    addOrder,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth должен использоваться внутри <AuthProvider>");
  return ctx;
}
