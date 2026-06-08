import { NextResponse } from "next/server";
import { verifyCredentials, startSession, getPublicAdmin } from "@/lib/store";
import { ADMIN_COOKIE } from "@/lib/admin-session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const username = String(body.username ?? "").trim();
  const password = String(body.password ?? "");

  if (!username || !password) {
    return NextResponse.json({ error: "Введите логин и пароль." }, { status: 400 });
  }
  if (!verifyCredentials(username, password)) {
    return NextResponse.json({ error: "Неверный логин или пароль." }, { status: 401 });
  }

  const token = startSession();
  const { mustChangePassword } = getPublicAdmin();
  const res = NextResponse.json({ ok: true, mustChangePassword });
  res.cookies.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8, // 8 часов
  });
  return res;
}
