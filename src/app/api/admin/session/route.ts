import { NextResponse } from "next/server";
import { clearSession } from "@/lib/store";
import { ADMIN_COOKIE, getAdminSession } from "@/lib/admin-session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const session = getAdminSession();
  return NextResponse.json({ authenticated: !!session, ...(session ?? {}) });
}

// Выход
export async function DELETE() {
  clearSession();
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(ADMIN_COOKIE);
  return res;
}
