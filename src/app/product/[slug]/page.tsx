import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findBySlug, relatedFrom } from "@/data/products";
import { getProducts } from "@/lib/store";
import { categoryBySlug } from "@/data/categories";
import { ProductDetail } from "./ProductDetail";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";

export const dynamic = "force-dynamic";

interface Params {
  params: { slug: string };
}

export function generateMetadata({ params }: Params): Metadata {
  const product = findBySlug(getProducts(), params.slug);
  if (!product) return { title: "Товар не найден" };
  return {
    title: product.name,
    description: product.shortDescription,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: `${product.name} — Краника`,
      description: product.shortDescription,
      type: "website",
    },
  };
}

export default function ProductPage({ params }: Params) {
  const products = getProducts();
  const product = findBySlug(products, params.slug);
  if (!product) notFound();

  const category = categoryBySlug(product.category);
  const related = relatedFrom(products, product, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    brand: { "@type": "Brand", name: product.brand },
    category: category?.title,
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "RUB",
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviews,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="container">
        <nav className="breadcrumbs" aria-label="Хлебные крошки">
          <Link href="/">Главная</Link>
          <span className="sep">/</span>
          <Link href="/catalog">Каталог</Link>
          {category && (
            <>
              <span className="sep">/</span>
              <Link href={`/catalog?category=${category.slug}`}>{category.title}</Link>
            </>
          )}
          <span className="sep">/</span>
          <span className="current">{product.name}</span>
        </nav>

        <ProductDetail product={product} />

        {/* Похожие товары */}
        {related.length > 0 && (
          <section className="section" style={{ paddingTop: 24 }}>
            <div className="section-head" style={{ textAlign: "left", margin: "0 0 32px", maxWidth: "none" }}>
              <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)" }}>Похожие товары</h2>
              <div className="divider-gold" style={{ margin: "1rem 0 0" }} />
            </div>
            <div className="product-grid">
              {related.map((p, i) => (
                <Reveal key={p.id} delay={i * 70}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
