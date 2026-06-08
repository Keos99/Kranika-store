"use client";

import { useRouter } from "next/navigation";
import { LogoutIcon } from "@/components/icons";

export function AdminLogout() {
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/session", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <button
      onClick={logout}
      type="button"
      style={{ color: "inherit", display: "inline-flex", alignItems: "center", gap: 6 }}
    >
      <LogoutIcon size={16} /> Выйти
    </button>
  );
}
