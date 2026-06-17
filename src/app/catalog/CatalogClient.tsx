"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { CloseIcon, FilterIcon, SearchIcon } from "@/components/icons";
import { categoryBySlug, subcategoryTitle } from "@/data/categories";
import { formatNumber } from "@/lib/format";
import type { Product } from "@/types";

interface FilterOptions {
  brands: string[];
  materials: string[];
  colors: string[];
  priceRange: { min: number; max: number };
}

const PAGE_SIZE = 9;

const colorHex: Record<string, string> = {
  Золото: "#d4af37",
  Хром: "#c0c0c0",
  Никель: "#b8b8b8",
  Серебро: "#cfcfcf",
  "Матовый чёрный": "#2e2e2e",
  Белый: "#f2f2f2",
  Бронза: "#c0823f",
};

type Sort = "popular" | "price-asc" | "price-desc" | "rating" | "new";

export function CatalogClient({
  products,
  filterOptions,
  initialCategory,
  initialSub,
  initialQuery,
}: {
  products: Product[];
  filterOptions: FilterOptions;
  initialCategory?: string;
  initialSub?: string;
  initialQuery?: string;
}) {
  const [cats, setCats] = useState<string[]>(initialCategory ? [initialCategory] : []);
  const [subs, setSubs] = useState<string[]>(initialSub ? [initialSub] : []);
  const [brands, setBrands] = useState<string[]>([]);
  const [materials, setMaterials] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [priceMin, setPriceMin] = useState<string>("");
  const [priceMax, setPriceMax] = useState<string>("");
  const [query] = useState<string>(initialQuery ?? "");
  const [sort, setSort] = useState<Sort>("popular");
  const [page, setPage] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const activeCat = cats.length === 1 ? categoryBySlug(cats[0]) : undefined;

  function toggle(list: string[], setList: (v: string[]) => void, value: string) {
    setPage(1);
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  }

  function resetAll() {
    setCats([]);
    setSubs([]);
    setBrands([]);
    setMaterials([]);
    setColors([]);
    setPriceMin("");
    setPriceMax("");
    setPage(1);
  }

  const filtered = useMemo(() => {
    const min = priceMin ? Number(priceMin) : 0;
    const max = priceMax ? Number(priceMax) : Infinity;
    const q = query.trim().toLowerCase();

    const list = products.filter((p) => {
      if (cats.length && !cats.includes(p.category)) return false;
      if (subs.length && !subs.includes(p.subcategory)) return false;
      if (brands.length && !brands.includes(p.brand)) return false;
      if (materials.length && !materials.includes(p.material)) return false;
      if (colors.length && !colors.includes(p.color)) return false;
      if (p.price < min || p.price > max) return false;
      if (q) {
        const hay = `${p.name} ${p.brand} ${p.shortDescription} ${p.material} ${p.color}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case "new":
        sorted.sort((a, b) => Number(b.badge === "Новинка") - Number(a.badge === "Новинка"));
        break;
      default:
        sorted.sort(
          (a, b) => Number(!!b.bestseller) - Number(!!a.bestseller) || b.rating - a.rating,
        );
    }
    return sorted;
  }, [products, cats, subs, brands, materials, colors, priceMin, priceMax, query, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const pageItems = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const hasFilters =
    cats.length || subs.length || brands.length || materials.length || colors.length || priceMin || priceMax;

  const heading = activeCat?.title ?? (query ? `Поиск: «${query}»` : "Каталог сантехники");
  const subtitle =
    activeCat?.description ??
    "Премиальная сантехника с удобными фильтрами по цене, бренду, материалу и цвету.";

  return (
    <>
      <div className="page-head">
        <div className="container">
          <div className="breadcrumbs" style={{ padding: 0, marginBottom: 12 }}>
            <Link href="/">Главная</Link>
            <span className="sep">/</span>
            <span className="current">{activeCat ? activeCat.title : "Каталог"}</span>
          </div>
          <h1>{heading}</h1>
          <p>{subtitle}</p>
        </div>
      </div>

      <div className="container">
        <div className="catalog-layout">
          {/* Фильтры */}
          <aside className={`filters ${drawerOpen ? "open" : ""}`}>
            <div className="filters-head">
              <h3>Фильтры</h3>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                {hasFilters ? (
                  <button className="btn-ghost" onClick={resetAll} type="button" style={{ fontSize: ".8rem" }}>
                    Сбросить
                  </button>
                ) : null}
                <button
                  className="icon-btn filter-toggle"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Закрыть фильтры"
                  type="button"
                >
                  <CloseIcon />
                </button>
              </div>
            </div>

            {/* Тип товара */}
            <FilterGroup title="Тип товара">
              {categoryList.map((c) => (
                <Check
                  key={c.slug}
                  label={c.title}
                  checked={cats.includes(c.slug)}
                  onChange={() => toggle(cats, setCats, c.slug)}
                />
              ))}
            </FilterGroup>

            {/* Цена */}
            <FilterGroup title="Цена, ₽">
              <div className="price-inputs">
                <input
                  type="number"
                  inputMode="numeric"
                  placeholder={String(filterOptions.priceRange.min)}
                  value={priceMin}
                  min={0}
                  onChange={(e) => {
                    setPriceMin(e.target.value);
                    setPage(1);
                  }}
                  aria-label="Цена от"
                />
                <span style={{ color: "var(--muted)" }}>—</span>
                <input
                  type="number"
                  inputMode="numeric"
                  placeholder={String(filterOptions.priceRange.max)}
                  value={priceMax}
                  min={0}
                  onChange={(e) => {
                    setPriceMax(e.target.value);
                    setPage(1);
                  }}
                  aria-label="Цена до"
                />
              </div>
            </FilterGroup>

            {/* Бренд */}
            <FilterGroup title="Бренд">
              {filterOptions.brands.map((b) => (
                <Check key={b} label={b} checked={brands.includes(b)} onChange={() => toggle(brands, setBrands, b)} />
              ))}
            </FilterGroup>

            {/* Материал */}
            <FilterGroup title="Материал">
              {filterOptions.materials.map((m) => (
                <Check key={m} label={m} checked={materials.includes(m)} onChange={() => toggle(materials, setMaterials, m)} />
              ))}
            </FilterGroup>

            {/* Цвет */}
            <FilterGroup title="Цвет / покрытие">
              {filterOptions.colors.map((c) => (
                <Check
                  key={c}
                  label={c}
                  checked={colors.includes(c)}
                  onChange={() => toggle(colors, setColors, c)}
                  swatch={colorHex[c]}
                />
              ))}
            </FilterGroup>
          </aside>

          {/* Основная область */}
          <div className="catalog-main">
            <div className="catalog-toolbar">
              <button className="btn btn-outline filter-toggle" onClick={() => setDrawerOpen(true)} type="button">
                <FilterIcon size={18} /> Фильтры
              </button>
              <span className="catalog-count">
                Найдено <b>{formatNumber(filtered.length)}</b> товаров
              </span>
              <select
                className="sort-select"
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                aria-label="Сортировка"
              >
                <option value="popular">Сначала популярные</option>
                <option value="price-asc">Цена: по возрастанию</option>
                <option value="price-desc">Цена: по убыванию</option>
                <option value="rating">По рейтингу</option>
                <option value="new">Сначала новинки</option>
              </select>
            </div>

            {/* Активные подкатегории как чипы */}
            {subs.length > 0 && (
              <div className="chips">
                {subs.map((s) => (
                  <span className="chip" key={s}>
                    {subcategoryTitle(cats[0] ?? initialCategory ?? "", s)}
                    <button onClick={() => toggle(subs, setSubs, s)} aria-label="Убрать фильтр" type="button">
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}

            {pageItems.length > 0 ? (
              <div className="product-grid">
                {pageItems.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            ) : (
              <div className="empty">
                <SearchIcon size={56} />
                <h3 style={{ fontFamily: "var(--font-body)", marginBottom: 8 }}>Ничего не найдено</h3>
                <p>Попробуйте изменить параметры фильтра или сбросить их.</p>
                <button className="btn btn-gold-outline" onClick={resetAll} type="button" style={{ marginTop: 16 }}>
                  Сбросить фильтры
                </button>
              </div>
            )}

            {totalPages > 1 && (
              <Pagination page={current} totalPages={totalPages} onChange={setPage} />
            )}
          </div>
        </div>
      </div>

      <div className={`mobile-overlay ${drawerOpen ? "open" : ""}`} onClick={() => setDrawerOpen(false)} />
    </>
  );
}

/* ── Вспомогательные подкомпоненты ── */

const categoryList = [
  { slug: "smesiteli", title: "Смесители" },
  { slug: "rakoviny", title: "Раковины" },
  { slug: "dushevye-sistemy", title: "Душевые системы" },
  { slug: "vanny", title: "Ванны" },
  { slug: "unitazy-i-bide", title: "Унитазы и биде" },
  { slug: "kuhonnaya-santehnika", title: "Кухонная сантехника" },
  { slug: "aksessuary", title: "Аксессуары" },
  { slug: "komplektuyushchie", title: "Комплектующие" },
];

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="filter-group">
      <h4>{title}</h4>
      {children}
    </div>
  );
}

function Check({
  label,
  checked,
  onChange,
  swatch,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
  swatch?: string;
}) {
  return (
    <label className="check">
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span className="box" />
      {swatch && (
        <span
          style={{
            width: 14,
            height: 14,
            borderRadius: "50%",
            background: swatch,
            border: "1px solid rgba(0,0,0,.15)",
            flexShrink: 0,
          }}
        />
      )}
      <span>{label}</span>
    </label>
  );
}

function Pagination({
  page,
  totalPages,
  onChange,
}: {
  page: number;
  totalPages: number;
  onChange: (p: number) => void;
}) {
  const go = (p: number) => {
    onChange(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className="pagination" aria-label="Пагинация">
      <button onClick={() => go(page - 1)} disabled={page === 1} aria-label="Назад">
        ‹
      </button>
      {pages.map((p) => (
        <button key={p} className={p === page ? "active" : ""} onClick={() => go(p)} aria-current={p === page}>
          {p}
        </button>
      ))}
      <button onClick={() => go(page + 1)} disabled={page === totalPages} aria-label="Вперёд">
        ›
      </button>
    </nav>
  );
}
