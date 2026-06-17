"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { DropMark } from "@/components/Logo";

export function AdminLogin() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Ошибка входа");
        return;
      }
      router.push(data.mustChangePassword ? "/admin/password" : "/admin");
      router.refresh();
    } catch {
      setError("Сетевая ошибка. Попробуйте ещё раз.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="admin-login">
      <div className="auth-card" style={{ width: "min(420px, 100%)" }}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <DropMark uid="login" size={48} style={{ margin: "0 auto 12px" }} />
          <h2 style={{ fontFamily: "var(--font-body)", fontSize: "1.5rem" }}>Панель администратора</h2>
          <p style={{ color: "var(--muted)", fontSize: ".9rem" }}>Краника · вход для управления магазином</p>
        </div>

        <form onSubmit={submit} noValidate>
          <div className="field">
            <label htmlFor="u">Логин</label>
            <input id="u" className="input" value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" placeholder="admin" />
          </div>
          <div className="field">
            <label htmlFor="p">Пароль</label>
            <input id="p" className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" placeholder="••••••" />
          </div>

          {error && <p className="admin-error">{error}</p>}

          <button className="btn btn-gold btn-block btn-lg" type="submit" disabled={loading}>
            {loading ? "Вход…" : "Войти"}
          </button>
        </form>

        <p style={{ fontSize: ".8rem", color: "var(--muted)", textAlign: "center", marginTop: 16 }}>
          Первый вход: <b>admin</b> / <b>admin</b> — пароль нужно будет сменить.
        </p>
      </div>
    </div>
  );
}
