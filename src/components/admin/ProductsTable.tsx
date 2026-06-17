"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Product } from "@/types";
import { ProductImage } from "@/components/ProductImage";
import { categoryTitle } from "@/data/categories";
import { formatPrice } from "@/lib/format";
import { EditIcon, SearchIcon, TrashIcon } from "@/components/icons";

export function ProductsTable({ initial }: { initial: Product[] }) {
  const router = useRouter();
  const [list, setList] = useState<Product[]>(initial);
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState("");

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return list;
    return list.filter((p) =>
      `${p.name} ${p.brand} ${categoryTitle(p.category)}`.toLowerCase().includes(s),
    );
  }, [list, q]);

  async function remove(p: Product) {
    if (!confirm(`Удалить товар «${p.name}»?`)) return;
    setError("");
    setBusy(p.id);
    try {
      const res = await fetch(`/api/admin/products/${p.id}`, { method: "DELETE" });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        setError(d.error || "Не удалось удалить товар");
        return;
      }
      setList((prev) => prev.filter((x) => x.id !== p.id));
      router.refresh();
    } catch {
      setError("Сетевая ошибка");
    } finally {
      setBusy(null);
    }
  }

  return (
    <>
      {error && <p className="admin-error">{error}</p>}

      <div className="admin-card" style={{ marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
        <SearchIcon size={18} style={{ color: "var(--muted)" }} />
        <input
          className="input"
          placeholder="Поиск по названию, бренду, категории…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          style={{ border: "none", padding: "4px 0" }}
        />
      </div>

      <div className="admin-card" style={{ padding: 16, overflowX: "auto" }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th style={{ width: 64 }}>Фото</th>
              <th>Название</th>
              <th>Категория</th>
              <th>Цена</th>
              <th>Статус</th>
              <th style={{ textAlign: "right" }}>Действия</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id}>
                <td>
                  <div className="admin-thumb">
                    <ProductImage product={p} instanceId={`adm-${p.id}`} />
                  </div>
                </td>
                <td>
                  <Link href={`/admin/products/${p.id}`} style={{ fontWeight: 600 }}>{p.name}</Link>
                  <div style={{ fontSize: ".78rem", color: "var(--muted)" }}>{p.brand} · {p.color}</div>
                </td>
                <td style={{ color: "var(--ink-soft)" }}>{categoryTitle(p.category)}</td>
                <td style={{ fontWeight: 600, whiteSpace: "nowrap" }}>{formatPrice(p.price)}</td>
                <td>
                  <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                    {p.bestseller && <span className="badge badge-gold" style={{ fontSize: ".6rem" }}>Хит</span>}
                    {p.badge && <span className="badge" style={{ fontSize: ".6rem" }}>{p.badge}</span>}
                    {!p.inStock && <span className="badge badge-sale" style={{ fontSize: ".6rem" }}>Нет в наличии</span>}
                  </div>
                </td>
                <td>
                  <div className="admin-row-actions">
                    <Link href={`/admin/products/${p.id}`} className="btn btn-outline btn-sm">
                      <EditIcon size={14} /> Изменить
                    </Link>
                    <button className="btn btn-danger btn-sm" onClick={() => remove(p)} disabled={busy === p.id} type="button">
                      <TrashIcon size={14} /> {busy === p.id ? "…" : "Удалить"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} style={{ textAlign: "center", color: "var(--muted)", padding: 40 }}>
                  Товары не найдены.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
