import type { Metadata } from "next";
import { requirePasswordChanged } from "@/lib/admin-session";
import { getSettings } from "@/lib/store";
import { AdminShell } from "@/components/admin/AdminShell";
import { SettingsForm } from "@/components/admin/SettingsForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Настройки магазина",
  robots: { index: false, follow: false },
};

export default function AdminSettingsPage() {
  requirePasswordChanged();
  const settings = getSettings();

  return (
    <AdminShell active="settings">
      <div className="admin-head">
        <h1>Настройки магазина</h1>
      </div>
      <p style={{ color: "var(--muted)", marginBottom: 20, marginTop: -12 }}>
        Эти данные отображаются в хедере, футере и на странице «Контакты».
      </p>
      <SettingsForm initial={settings} />
    </AdminShell>
  );
}
