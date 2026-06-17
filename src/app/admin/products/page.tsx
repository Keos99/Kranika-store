import type { Metadata } from "next";
import Link from "next/link";
import { requirePasswordChanged } from "@/lib/admin-session";
import { getProducts } from "@/lib/store";
import { AdminShell } from "@/components/admin/AdminShell";
import { ProductsTable } from "@/components/admin/ProductsTable";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Товары",
  robots: { index: false, follow: false },
};

export default function AdminProductsPage() {
  requirePasswordChanged();
  const products = getProducts();

  return (
    <AdminShell active="products">
      <div className="admin-head">
        <h1>Товары · {products.length}</h1>
        <Link href="/admin/products/new" className="btn btn-gold btn-sm">+ Добавить товар</Link>
      </div>

      <ProductsTable initial={products} />
    </AdminShell>
  );
}
