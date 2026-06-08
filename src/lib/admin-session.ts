import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isValidSession, getPublicAdmin } from "./store";
import type { AdminPublic } from "@/types";

export const ADMIN_COOKIE = "kranika_admin";

/** Текущая сессия по cookie (или null). Для серверных компонентов и роутов. */
export function getAdminSession(): AdminPublic | null {
  const token = cookies().get(ADMIN_COOKIE)?.value;
  if (!isValidSession(token)) return null;
  return getPublicAdmin();
}

/** true, если запрос авторизован как админ (для API-роутов). */
export function isAuthed(): boolean {
  return isValidSession(cookies().get(ADMIN_COOKIE)?.value);
}

/** Требует авторизацию — иначе редирект на страницу входа. */
export function requireAdmin(): AdminPublic {
  const session = getAdminSession();
  if (!session) redirect("/admin/login");
  return session;
}

/** Требует авторизацию и смену стартового пароля. */
export function requirePasswordChanged(): AdminPublic {
  const session = requireAdmin();
  if (session.mustChangePassword) redirect("/admin/password");
  return session;
}
