"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { StoreSettings } from "@/types";

export function SettingsForm({ initial }: { initial: StoreSettings }) {
  const router = useRouter();
  const [s, setS] = useState<StoreSettings>(initial);
  const [error, setError] = useState("");
  const [ok, setOk] = useState(false);
  const [saving, setSaving] = useState(false);

  function set<K extends keyof StoreSettings>(key: K, value: StoreSettings[K]) {
    setS((prev) => ({ ...prev, [key]: value }));
    setOk(false);
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (!s.brandName.trim() || !s.email.trim()) {
      setError("Название магазина и e-mail обязательны.");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(s),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Ошибка сохранения");
        return;
      }
      setOk(true);
      router.refresh();
    } catch {
      setError("Сетевая ошибка");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate>
      {ok && <p className="admin-ok">Настройки сохранены. Изменения уже видны на сайте.</p>}
      {error && <p className="admin-error">{error}</p>}

      <div className="admin-card" style={{ marginBottom: 20 }}>
        <h3 style={{ fontFamily: "var(--font-body)", marginBottom: 16 }}>Основное</h3>
        <div className="admin-form-grid">
          <div className="field">
            <label>Название магазина <span className="req">*</span></label>
            <input className="input" value={s.brandName} onChange={(e) => set("brandName", e.target.value)} />
          </div>
          <div className="field">
            <label>Слоган</label>
            <input className="input" value={s.tagline} onChange={(e) => set("tagline", e.target.value)} />
          </div>
          <div className="field full">
            <label>О магазине (текст в футере)</label>
            <textarea className="textarea" value={s.aboutShort} onChange={(e) => set("aboutShort", e.target.value)} />
          </div>
        </div>
      </div>

      <div className="admin-card" style={{ marginBottom: 20 }}>
        <h3 style={{ fontFamily: "var(--font-body)", marginBottom: 16 }}>Контакты</h3>
        <div className="admin-form-grid">
          <div className="field">
            <label>Телефон</label>
            <input className="input" value={s.phone} onChange={(e) => set("phone", e.target.value)} />
          </div>
          <div className="field">
            <label>E-mail <span className="req">*</span></label>
            <input className="input" value={s.email} onChange={(e) => set("email", e.target.value)} inputMode="email" />
          </div>
          <div className="field">
            <label>Адрес</label>
            <input className="input" value={s.address} onChange={(e) => set("address", e.target.value)} />
          </div>
          <div className="field">
            <label>Часы работы</label>
            <input className="input" value={s.hours} onChange={(e) => set("hours", e.target.value)} />
          </div>
          <div className="field">
            <label>Telegram (ссылка)</label>
            <input className="input" value={s.telegram} onChange={(e) => set("telegram", e.target.value)} />
          </div>
          <div className="field">
            <label>WhatsApp (ссылка)</label>
            <input className="input" value={s.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} />
          </div>
        </div>
      </div>

      <div className="admin-card">
        <h3 style={{ fontFamily: "var(--font-body)", marginBottom: 16 }}>Карта (страница «Контакты»)</h3>
        <div className="field">
          <label>URL встраиваемой карты (iframe src)</label>
          <textarea className="textarea" value={s.mapEmbedSrc} onChange={(e) => set("mapEmbedSrc", e.target.value)} style={{ minHeight: 80 }} />
          <p style={{ fontSize: ".78rem", color: "var(--muted)", marginTop: 6 }}>
            Вставьте ссылку «для встраивания» из Яндекс.Карт или OpenStreetMap/Google Maps.
          </p>
        </div>

        <button className="btn btn-gold btn-lg" type="submit" disabled={saving} style={{ marginTop: 8 }}>
          {saving ? "Сохранение…" : "Сохранить настройки"}
        </button>
      </div>
    </form>
  );
}
