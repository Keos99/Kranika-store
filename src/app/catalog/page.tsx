import type { Metadata } from "next";
import { CatalogClient } from "./CatalogClient";
import { categoryBySlug } from "@/data/categories";

interface SP {
  searchParams: { category?: string; sub?: string; q?: string };
}

export function generateMetadata({ searchParams }: SP): Metadata {
  const cat = searchParams.category ? categoryBySlug(searchParams.category) : undefined;
  if (cat) {
    return {
      title: cat.title,
      description: `${cat.title} — ${cat.description} Купить в премиальном магазине сантехники «Краника».`,
      alternates: { canonical: `/catalog?category=${cat.slug}` },
    };
  }
  return {
    title: "Каталог сантехники",
    description:
      "Полный каталог премиальной сантехники «Краника»: смесители, раковины, ванны, душевые системы, унитазы, аксессуары и комплектующие. Удобные фильтры по цене, бренду, материалу и цвету.",
    alternates: { canonical: "/catalog" },
  };
}

export default function CatalogPage({ searchParams }: SP) {
  const { category, sub, q } = searchParams;
  // key форсирует переинициализацию фильтров при переходе из меню/поиска
  return (
    <CatalogClient
      key={`${category ?? ""}-${sub ?? ""}-${q ?? ""}`}
      initialCategory={category}
      initialSub={sub}
      initialQuery={q}
    />
  );
}
