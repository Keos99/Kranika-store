import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { UPLOADS_DIR } from "@/lib/store";

export const runtime = "nodejs";

const MIME: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  gif: "image/gif",
  svg: "image/svg+xml",
  avif: "image/avif",
};

export async function GET(_request: Request, { params }: { params: { name: string } }) {
  const name = params.name;
  // Защита от path traversal — только безопасные имена файлов.
  if (!/^[a-zA-Z0-9._-]+$/.test(name)) {
    return new NextResponse("Bad request", { status: 400 });
  }

  const file = path.join(UPLOADS_DIR, name);
  if (!file.startsWith(UPLOADS_DIR) || !fs.existsSync(file)) {
    return new NextResponse("Not found", { status: 404 });
  }

  const ext = path.extname(name).slice(1).toLowerCase();
  const type = MIME[ext] ?? "application/octet-stream";
  const data = fs.readFileSync(file);

  return new NextResponse(new Uint8Array(data), {
    headers: {
      "Content-Type": type,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
