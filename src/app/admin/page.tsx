import type { Metadata } from "next";
import Link from "next/link";
import { requirePasswordChanged } from "@/lib/admin-session";
import { getProducts } from "@/lib/store";
import { categories } from "@/data/categories";
import { AdminShell } from "@/components/admin/AdminShell";
import { ArrowRight, EditIcon, PackageIcon, ShieldIcon } from "@/components/icons";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Дашборд",
  robots: { index: false, follow: false },
};

export default function AdminDashboard() {
  requirePasswordChanged();
  const products = getProducts();
  const bestsellers = products.filter((p) => p.bestseller).length;
  const withImages = products.filter((p) => p.image).length;

  return (
    <AdminShell active="dashboard">
      <div className="admin-head">
        <h1>Дашборд</h1>
        <Link href="/admin/products/new" className="btn btn-gold btn-sm">+ Добавить товар</Link>
      </div>

      <div className="admin-stats">
        <div className="admin-stat">
          <div className="num metallic-gold">{products.length}</div>
          <div className="lbl">товаров в каталоге</div>
        </div>
        <div className="admin-stat">
          <div className="num metallic-gold">{bestsellers}</div>
          <div className="lbl">в хитах продаж</div>
        </div>
        <div className="admin-stat">
          <div className="num metallic-gold">{categories.length}</div>
          <div className="lbl">категорий</div>
        </div>
        <div className="admin-stat">
          <div className="num metallic-gold">{withImages}</div>
          <div className="lbl">с загруженными фото</div>
        </div>
      </div>

      <div className="admin-card">
        <h3 style={{ fontFamily: "var(--font-body)", marginBottom: 16 }}>Быстрые действия</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
          <Link href="/admin/products" className="btn btn-outline" style={{ justifyContent: "flex-start" }}>
            <PackageIcon size={18} /> Управление товарами <ArrowRight size={16} style={{ marginLeft: "auto" }} />
          </Link>
          <Link href="/admin/settings" className="btn btn-outline" style={{ justifyContent: "flex-start" }}>
            <EditIcon size={18} /> Настройки магазина <ArrowRight size={16} style={{ marginLeft: "auto" }} />
          </Link>
          <Link href="/admin/password" className="btn btn-outline" style={{ justifyContent: "flex-start" }}>
            <ShieldIcon size={18} /> Сменить пароль <ArrowRight size={16} style={{ marginLeft: "auto" }} />
          </Link>
        </div>
      </div>
    </AdminShell>
  );
}
