import { NextResponse } from "next/server";
import { changePassword } from "@/lib/store";
import { isAuthed } from "@/lib/admin-session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isAuthed()) {
    return NextResponse.json({ error: "Требуется авторизация." }, { status: 401 });
  }

  const body = await request.json().catch(() => ({}));
  const currentPassword = String(body.currentPassword ?? "");
  const newPassword = String(body.newPassword ?? "");

  if (newPassword.length < 4) {
    return NextResponse.json({ error: "Новый пароль должен быть не короче 4 символов." }, { status: 400 });
  }
  if (currentPassword === newPassword) {
    return NextResponse.json({ error: "Новый пароль должен отличаться от текущего." }, { status: 400 });
  }
  if (!changePassword(currentPassword, newPassword)) {
    return NextResponse.json({ error: "Текущий пароль указан неверно." }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
