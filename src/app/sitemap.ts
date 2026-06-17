import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/store";
import { categories } from "@/data/categories";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://kranika.ru";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const products = getProducts();

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${base}/catalog`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/contacts`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/warranty`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/returns`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
  ];

  const categoryPages: MetadataRoute.Sitemap = categories.map((c) => ({
    url: `${base}/catalog?category=${c.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const productPages: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${base}/product/${p.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticPages, ...categoryPages, ...productPages];
}
