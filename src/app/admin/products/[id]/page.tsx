import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requirePasswordChanged } from "@/lib/admin-session";
import { getProductById } from "@/lib/store";
import { AdminShell } from "@/components/admin/AdminShell";
import { ProductForm } from "@/components/admin/ProductForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Редактирование товара",
  robots: { index: false, follow: false },
};

export default function EditProductPage({ params }: { params: { id: string } }) {
  requirePasswordChanged();
  const product = getProductById(params.id);
  if (!product) notFound();

  return (
    <AdminShell active="products">
      <div className="admin-head">
        <h1>Редактирование товара</h1>
        <Link href="/admin/products" className="btn btn-outline btn-sm">← К списку</Link>
      </div>
      <ProductForm initial={product} />
    </AdminShell>
  );
}
