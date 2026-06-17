import Link from "next/link";
import type { ReactNode } from "react";
import { DropMark } from "@/components/Logo";
import { AdminLogout } from "./AdminLogout";
import { EditIcon, GemIcon, PackageIcon, ShieldIcon } from "@/components/icons";

const NAV = [
  { key: "dashboard", href: "/admin", label: "Дашборд", Icon: GemIcon },
  { key: "products", href: "/admin/products", label: "Товары", Icon: PackageIcon },
  { key: "settings", href: "/admin/settings", label: "Настройки магазина", Icon: EditIcon },
  { key: "password", href: "/admin/password", label: "Сменить пароль", Icon: ShieldIcon },
];

export function AdminShell({ active, children }: { active: string; children: ReactNode }) {
  return (
    <div className="admin">
      <div className="admin-bar">
        <div style={{ display: "flex", alignItems: "center" }}>
          <DropMark uid="adm" size={32} />
          <span className="logo-name" style={{ marginLeft: 10 }}>Краника</span>
          <span className="admin-badge">Админка</span>
        </div>
        <div className="admin-bar-right">
          <Link href="/" target="_blank" rel="noopener noreferrer">Открыть сайт ↗</Link>
          <AdminLogout />
        </div>
      </div>

      <div className="admin-layout">
        <aside className="admin-aside">
          <nav className="admin-nav">
            {NAV.map(({ key, href, label, Icon }) => (
              <Link key={key} href={href} className={active === key ? "active" : ""}>
                <Icon size={18} /> {label}
              </Link>
            ))}
          </nav>
        </aside>

        <div className="admin-content">{children}</div>
      </div>
    </div>
  );
}
