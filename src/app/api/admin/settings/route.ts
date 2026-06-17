import { NextResponse } from "next/server";
import { getSettings, saveSettings } from "@/lib/store";
import { isAuthed } from "@/lib/admin-session";
import type { StoreSettings } from "@/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const FIELDS: (keyof StoreSettings)[] = [
  "brandName", "tagline", "phone", "email", "address",
  "hours", "telegram", "whatsapp", "aboutShort", "mapEmbedSrc",
];

export async function GET() {
  if (!isAuthed()) return NextResponse.json({ error: "Не авторизовано" }, { status: 401 });
  return NextResponse.json({ settings: getSettings() });
}

export async function PUT(request: Request) {
  if (!isAuthed()) return NextResponse.json({ error: "Не авторизовано" }, { status: 401 });
  const body = await request.json().catch(() => ({}));

  const patch: Partial<StoreSettings> = {};
  for (const key of FIELDS) {
    if (typeof body[key] === "string") patch[key] = body[key].trim();
  }
  if (!patch.brandName || !patch.email) {
    return NextResponse.json({ error: "Название магазина и e-mail обязательны." }, { status: 400 });
  }

  const settings = saveSettings(patch);
  return NextResponse.json({ ok: true, settings });
}
