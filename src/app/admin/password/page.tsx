import type { Metadata } from "next";
import { requireAdmin } from "@/lib/admin-session";
import { AdminShell } from "@/components/admin/AdminShell";
import { PasswordForm } from "@/components/admin/PasswordForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Смена пароля",
  robots: { index: false, follow: false },
};

export default function AdminPasswordPage() {
  const session = requireAdmin();

  return (
    <AdminShell active="password">
      <div className="admin-head">
        <h1>Смена пароля</h1>
      </div>

      {session.mustChangePassword && (
        <div className="admin-notice">
          🔒 В целях безопасности смените стандартный пароль <b>admin</b> при первом входе.
          Доступ к другим разделам откроется после смены.
        </div>
      )}

      <div className="admin-card" style={{ maxWidth: 480 }}>
        <PasswordForm forced={session.mustChangePassword} />
      </div>
    </AdminShell>
  );
}
