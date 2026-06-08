import type { Metadata } from "next";
import Link from "next/link";
import { requirePasswordChanged } from "@/lib/admin-session";
import { AdminShell } from "@/components/admin/AdminShell";
import { ProductForm } from "@/components/admin/ProductForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Новый товар",
  robots: { index: false, follow: false },
};

export default function NewProductPage() {
  requirePasswordChanged();
  return (
    <AdminShell active="products">
      <div className="admin-head">
        <h1>Новый товар</h1>
        <Link href="/admin/products" className="btn btn-outline btn-sm">← К списку</Link>
      </div>
      <ProductForm />
    </AdminShell>
  );
}
