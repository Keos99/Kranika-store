"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

export function PasswordForm({ forced }: { forced: boolean }) {
  const router = useRouter();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [ok, setOk] = useState(false);
  const [loading, setLoading] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (next.length < 4) return setError("Новый пароль должен быть не короче 4 символов.");
    if (next !== confirm) return setError("Пароли не совпадают.");
    if (next === current) return setError("Новый пароль должен отличаться от текущего.");

    setLoading(true);
    try {
      const res = await fetch("/api/admin/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword: current, newPassword: next }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Ошибка смены пароля");
        return;
      }
      setOk(true);
      setCurrent("");
      setNext("");
      setConfirm("");
      // Обновляем серверные данные и уходим на дашборд.
      router.refresh();
      setTimeout(() => router.push("/admin"), 900);
    } catch {
      setError("Сетевая ошибка.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate>
      {ok && <p className="admin-ok">Пароль обновлён. Перенаправляем в админку…</p>}
      {error && <p className="admin-error">{error}</p>}

      <div className="field">
        <label htmlFor="cp">Текущий пароль</label>
        <input id="cp" className="input" type="password" value={current} onChange={(e) => setCurrent(e.target.value)} autoComplete="current-password" placeholder={forced ? "admin" : "••••••"} />
      </div>
      <div className="field">
        <label htmlFor="np">Новый пароль</label>
        <input id="np" className="input" type="password" value={next} onChange={(e) => setNext(e.target.value)} autoComplete="new-password" />
      </div>
      <div className="field">
        <label htmlFor="cf">Повторите новый пароль</label>
        <input id="cf" className="input" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" />
      </div>

      <button className="btn btn-gold btn-lg" type="submit" disabled={loading}>
        {loading ? "Сохраняем…" : "Сменить пароль"}
      </button>
    </form>
  );
}
