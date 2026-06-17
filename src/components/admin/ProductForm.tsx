"use client";

import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { Product } from "@/types";
import { categories } from "@/data/categories";
import { ProductImage } from "@/components/ProductImage";
import { TrashIcon } from "@/components/icons";

const BRANDS = ["Краника", "AquaLux", "Bravat", "Grohe", "Hansgrohe", "Jacob Delafon"];
const MATERIALS = [
  "Латунь", "Нержавеющая сталь", "Керамика", "Акрил", "Чугун",
  "Искусственный камень", "Стекло", "Сталь", "Пластик", "Алюминий", "Резина",
];
const COLORS = ["Золото", "Хром", "Матовый чёрный", "Белый", "Бронза", "Никель", "Серебро"];

export function ProductForm({ initial }: { initial?: Product }) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);

  const [f, setF] = useState({
    name: initial?.name ?? "",
    category: initial?.category ?? categories[0].slug,
    subcategory: initial?.subcategory ?? categories[0].subcategories[0].slug,
    price: initial?.price?.toString() ?? "",
    oldPrice: initial?.oldPrice?.toString() ?? "",
    brand: initial?.brand ?? "Краника",
    material: initial?.material ?? MATERIALS[0],
    color: initial?.color ?? COLORS[0],
    short: initial?.shortDescription ?? "",
    description: initial?.description ?? "",
    badge: initial?.badge ?? "",
    bestseller: initial?.bestseller ?? false,
    inStock: initial?.inStock ?? true,
  });

  const [imageUrl, setImageUrl] = useState(initial?.image ?? "");
  const [imgMode, setImgMode] = useState<"upload" | "url">(
    initial?.image && !initial.image.startsWith("/api/uploads") ? "url" : "upload",
  );
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const subOptions = categories.find((c) => c.slug === f.category)?.subcategories ?? [];

  function set<K extends keyof typeof f>(key: K, value: (typeof f)[K]) {
    setF((prev) => ({ ...prev, [key]: value }));
  }

  function changeCategory(slug: string) {
    const cat = categories.find((c) => c.slug === slug);
    setF((prev) => ({ ...prev, category: slug, subcategory: cat?.subcategories[0]?.slug ?? "" }));
  }

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) setError(data.error || "Ошибка загрузки файла");
      else setImageUrl(data.url);
    } catch {
      setError("Не удалось загрузить файл");
    } finally {
      setUploading(false);
    }
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (!f.name || !f.brand || !f.material || !f.color || !f.short) {
      setError("Заполните обязательные поля (отмечены *).");
      return;
    }
    if (!(Number(f.price) > 0)) {
      setError("Укажите корректную цену.");
      return;
    }

    setSaving(true);
    const payload = {
      ...f,
      price: Number(f.price),
      oldPrice: f.oldPrice ? Number(f.oldPrice) : undefined,
      image: imageUrl || undefined,
    };
    try {
      const res = await fetch(
        initial ? `/api/admin/products/${initial.id}` : "/api/admin/products",
        {
          method: initial ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Ошибка сохранения");
        setSaving(false);
        return;
      }
      router.push("/admin/products");
      router.refresh();
    } catch {
      setError("Сетевая ошибка");
      setSaving(false);
    }
  }

  const preview = {
    id: initial?.id ?? "preview",
    name: f.name || "Превью",
    category: f.category,
    color: f.color,
    image: imageUrl || undefined,
  } as Product;

  return (
    <form onSubmit={submit} noValidate>
      {error && <p className="admin-error">{error}</p>}

      {/* Изображение */}
      <div className="admin-card" style={{ marginBottom: 20 }}>
        <h3 style={{ fontFamily: "var(--font-body)", marginBottom: 16 }}>Изображение товара</h3>
        <div className="image-picker">
          <div className="image-preview">
            <ProductImage product={preview} instanceId={`prev-${preview.id}`} />
          </div>

          <div className="image-picker-controls">
            <div className="seg">
              <button type="button" className={imgMode === "upload" ? "active" : ""} onClick={() => setImgMode("upload")}>
                Загрузить файл
              </button>
              <button type="button" className={imgMode === "url" ? "active" : ""} onClick={() => setImgMode("url")}>
                Ссылка
              </button>
            </div>

            {imgMode === "upload" ? (
              <div>
                <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml,image/avif" onChange={onFile} style={{ display: "none" }} />
                <button type="button" className="btn btn-outline" onClick={() => fileRef.current?.click()} disabled={uploading}>
                  {uploading ? "Загрузка…" : "Выбрать файл с компьютера"}
                </button>
                <p style={{ fontSize: ".78rem", color: "var(--muted)", marginTop: 8 }}>
                  PNG, JPG, WEBP, GIF, SVG, AVIF — до 5 МБ.
                </p>
              </div>
            ) : (
              <div className="field" style={{ marginBottom: 0 }}>
                <input
                  className="input"
                  placeholder="https://example.com/photo.jpg"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  inputMode="url"
                />
              </div>
            )}

            {imageUrl && (
              <button type="button" className="btn-ghost" style={{ marginTop: 10, color: "#b3261e" }} onClick={() => { setImageUrl(""); if (fileRef.current) fileRef.current.value = ""; }}>
                <TrashIcon size={14} style={{ display: "inline", verticalAlign: "-2px", marginRight: 4 }} />
                Убрать изображение (показать стандартную картинку)
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Основные поля */}
      <div className="admin-card">
        <div className="admin-form-grid">
          <div className="field full">
            <label>Название <span className="req">*</span></label>
            <input className="input" value={f.name} onChange={(e) => set("name", e.target.value)} placeholder="Например: Смеситель для раковины «Aurum»" />
          </div>

          <div className="field">
            <label>Категория <span className="req">*</span></label>
            <select className="select" value={f.category} onChange={(e) => changeCategory(e.target.value)}>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>{c.title}</option>
              ))}
            </select>
          </div>

          <div className="field">
            <label>Подкатегория <span className="req">*</span></label>
            <select className="select" value={f.subcategory} onChange={(e) => set("subcategory", e.target.value)}>
              {subOptions.map((s) => (
                <option key={s.slug} value={s.slug}>{s.title}</option>
              ))}
            </select>
          </div>

          <div className="field">
            <label>Цена, ₽ <span className="req">*</span></label>
            <input className="input" type="number" min={0} value={f.price} onChange={(e) => set("price", e.target.value)} placeholder="18900" />
          </div>

          <div className="field">
            <label>Старая цена, ₽ (для скидки)</label>
            <input className="input" type="number" min={0} value={f.oldPrice} onChange={(e) => set("oldPrice", e.target.value)} placeholder="22500" />
          </div>

          <div className="field">
            <label>Бренд <span className="req">*</span></label>
            <input className="input" list="brands" value={f.brand} onChange={(e) => set("brand", e.target.value)} />
            <datalist id="brands">{BRANDS.map((b) => <option key={b} value={b} />)}</datalist>
          </div>

          <div className="field">
            <label>Материал <span className="req">*</span></label>
            <input className="input" list="materials" value={f.material} onChange={(e) => set("material", e.target.value)} />
            <datalist id="materials">{MATERIALS.map((m) => <option key={m} value={m} />)}</datalist>
          </div>

          <div className="field">
            <label>Цвет / покрытие <span className="req">*</span></label>
            <input className="input" list="colors" value={f.color} onChange={(e) => set("color", e.target.value)} />
            <datalist id="colors">{COLORS.map((c) => <option key={c} value={c} />)}</datalist>
          </div>

          <div className="field">
            <label>Бейдж (необязательно)</label>
            <input className="input" value={f.badge} onChange={(e) => set("badge", e.target.value)} placeholder="Новинка, -15%, Premium…" />
          </div>

          <div className="field full">
            <label>Краткое описание <span className="req">*</span></label>
            <input className="input" value={f.short} onChange={(e) => set("short", e.target.value)} placeholder="Одно предложение для карточки товара" />
          </div>

          <div className="field full">
            <label>Полное описание (необязательно — иначе сгенерируется автоматически)</label>
            <textarea className="textarea" value={f.description} onChange={(e) => set("description", e.target.value)} />
          </div>

          <div className="field">
            <label className="check" style={{ marginTop: 8 }}>
              <input type="checkbox" checked={f.bestseller} onChange={(e) => set("bestseller", e.target.checked)} />
              <span className="box" />
              <span>Показывать в «Хитах продаж»</span>
            </label>
          </div>

          <div className="field">
            <label className="check" style={{ marginTop: 8 }}>
              <input type="checkbox" checked={f.inStock} onChange={(e) => set("inStock", e.target.checked)} />
              <span className="box" />
              <span>В наличии</span>
            </label>
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
          <button className="btn btn-gold btn-lg" type="submit" disabled={saving || uploading}>
            {saving ? "Сохранение…" : initial ? "Сохранить изменения" : "Добавить товар"}
          </button>
          <button className="btn btn-outline btn-lg" type="button" onClick={() => router.push("/admin/products")}>
            Отмена
          </button>
        </div>
      </div>
    </form>
  );
}
