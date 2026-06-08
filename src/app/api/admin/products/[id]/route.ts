import { NextResponse } from "next/server";
import { updateProduct, deleteProduct, type ProductInput } from "@/lib/store";
import { isAuthed } from "@/lib/admin-session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function parseInput(body: any): { input?: ProductInput; error?: string } {
  const required = ["name", "category", "subcategory", "brand", "material", "color", "short"];
  for (const f of required) {
    if (!body?.[f] || String(body[f]).trim() === "") return { error: `Заполните поле: ${f}` };
  }
  const price = Number(body.price);
  if (!Number.isFinite(price) || price <= 0) return { error: "Укажите корректную цену." };

  return {
    input: {
      name: String(body.name).trim(),
      category: String(body.category),
      subcategory: String(body.subcategory),
      price,
      oldPrice: body.oldPrice ? Number(body.oldPrice) : undefined,
      brand: String(body.brand).trim(),
      material: String(body.material).trim(),
      color: String(body.color).trim(),
      short: String(body.short).trim(),
      description: body.description ? String(body.description).trim() : undefined,
      badge: body.badge ? String(body.badge).trim() : undefined,
      bestseller: Boolean(body.bestseller),
      inStock: body.inStock === undefined ? true : Boolean(body.inStock),
      image: body.image ? String(body.image).trim() : undefined,
    },
  };
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  if (!isAuthed()) return NextResponse.json({ error: "Не авторизовано" }, { status: 401 });
  const body = await request.json().catch(() => ({}));
  const { input, error } = parseInput(body);
  if (error) return NextResponse.json({ error }, { status: 400 });
  const product = updateProduct(params.id, input!);
  if (!product) return NextResponse.json({ error: "Товар не найден" }, { status: 404 });
  return NextResponse.json({ ok: true, product });
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  if (!isAuthed()) return NextResponse.json({ error: "Не авторизовано" }, { status: 401 });
  const ok = deleteProduct(params.id);
  if (!ok) return NextResponse.json({ error: "Товар не найден" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
