"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { EditIcon, LogoutIcon, PackageIcon } from "@/components/icons";
import { formatDate, formatPrice, pluralize } from "@/lib/format";

export function AccountClient() {
  const { user, hydrated, orders, login, register, logout, updateUser } = useAuth();
  const { notify } = useToast();

  if (!hydrated) {
    return (
      <div className="container" style={{ padding: "80px 0", textAlign: "center", color: "var(--muted)" }}>
        Загрузка…
      </div>
    );
  }

  if (!user) return <AuthForms onLogin={login} onRegister={register} />;

  return (
    <Dashboard
      user={user}
      orders={orders}
      onLogout={() => {
        logout();
        notify("Вы вышли из аккаунта");
      }}
      onSave={(data) => {
        updateUser(data);
        notify("Данные профиля обновлены");
      }}
    />
  );
}

/* ───────────── Вход / Регистрация ───────────── */
function AuthForms({
  onLogin,
  onRegister,
}: {
  onLogin: ReturnType<typeof useAuth>["login"];
  onRegister: ReturnType<typeof useAuth>["register"];
}) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (!form.email || !form.password || (mode === "register" && !form.name)) {
      setError("Заполните все поля.");
      return;
    }
    if (form.password.length < 4) {
      setError("Пароль должен быть не короче 4 символов.");
      return;
    }
    const res =
      mode === "login"
        ? onLogin({ email: form.email, password: form.password })
        : onRegister({ name: form.name, email: form.email, password: form.password });
    if (!res.ok) setError(res.error || "Ошибка");
  }

  return (
    <div className="container">
      <div className="auth-wrap">
        <div className="section-head" style={{ marginBottom: 24 }}>
          <span className="eyebrow">Личный кабинет</span>
          <h2 style={{ fontSize: "2rem" }}>{mode === "login" ? "Вход в аккаунт" : "Регистрация"}</h2>
        </div>

        <div className="auth-card">
          <div className="auth-tabs">
            <button className={mode === "login" ? "active" : ""} onClick={() => { setMode("login"); setError(""); }} type="button">
              Вход
            </button>
            <button className={mode === "register" ? "active" : ""} onClick={() => { setMode("register"); setError(""); }} type="button">
              Регистрация
            </button>
          </div>

          <form onSubmit={submit} noValidate>
            {mode === "register" && (
              <div className="field">
                <label htmlFor="r-name">Имя</label>
                <input id="r-name" className="input" value={form.name} onChange={set("name")} placeholder="Ваше имя" autoComplete="name" />
              </div>
            )}
            <div className="field">
              <label htmlFor="a-email">E-mail</label>
              <input id="a-email" className="input" type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" autoComplete="email" />
            </div>
            <div className="field">
              <label htmlFor="a-pass">Пароль</label>
              <input id="a-pass" className="input" type="password" value={form.password} onChange={set("password")} placeholder="••••••" autoComplete={mode === "login" ? "current-password" : "new-password"} />
            </div>

            {error && <p className="field-error" style={{ marginBottom: 12 }}>{error}</p>}

            <button className="btn btn-gold btn-block btn-lg" type="submit">
              {mode === "login" ? "Войти" : "Зарегистрироваться"}
            </button>
          </form>

          <p style={{ fontSize: ".82rem", color: "var(--muted)", textAlign: "center", marginTop: 16 }}>
            {mode === "login" ? "Нет аккаунта? " : "Уже есть аккаунт? "}
            <button
              onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}
              style={{ color: "var(--gold-dark)", fontWeight: 600 }}
              type="button"
            >
              {mode === "login" ? "Зарегистрироваться" : "Войти"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

/* ───────────── Кабинет ───────────── */
function Dashboard({
  user,
  orders,
  onLogout,
  onSave,
}: {
  user: NonNullable<ReturnType<typeof useAuth>["user"]>;
  orders: ReturnType<typeof useAuth>["orders"];
  onLogout: () => void;
  onSave: (data: { name?: string; phone?: string; address?: string }) => void;
}) {
  const [tab, setTab] = useState<"orders" | "profile">("orders");
  const [profile, setProfile] = useState({
    name: user.name,
    phone: user.phone ?? "",
    address: user.address ?? "",
  });

  const initials = user.name.trim().slice(0, 2).toUpperCase() || "К";
  const set = (k: keyof typeof profile) => (e: { target: { value: string } }) =>
    setProfile((p) => ({ ...p, [k]: e.target.value }));

  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>Личный кабинет</h1>
          <p>Добро пожаловать, {user.name}!</p>
        </div>
      </div>

      <div className="container">
        <div className="account-layout">
          <aside className="account-aside">
            <div className="account-user">
              <div className="avatar">{initials}</div>
              <div>
                <div style={{ fontWeight: 600 }}>{user.name}</div>
                <div style={{ fontSize: ".82rem", color: "var(--muted)" }}>{user.email}</div>
              </div>
            </div>
            <nav className="account-nav">
              <button className={tab === "orders" ? "active" : ""} onClick={() => setTab("orders")} type="button">
                <PackageIcon size={18} /> Мои заказы
              </button>
              <button className={tab === "profile" ? "active" : ""} onClick={() => setTab("profile")} type="button">
                <EditIcon size={18} /> Мои данные
              </button>
              <button onClick={onLogout} type="button">
                <LogoutIcon size={18} /> Выйти
              </button>
            </nav>
          </aside>

          <div>
            {tab === "orders" ? (
              <>
                <h2 style={{ fontFamily: "var(--font-body)", fontSize: "1.4rem", marginBottom: 20 }}>
                  История заказов
                </h2>
                {orders.length === 0 ? (
                  <div className="empty" style={{ padding: "60px 20px", border: "1px solid var(--line)", borderRadius: "var(--radius)" }}>
                    <PackageIcon size={48} />
                    <p style={{ marginTop: 12 }}>У вас пока нет заказов.</p>
                    <Link href="/catalog" className="btn btn-gold-outline" style={{ marginTop: 16 }}>
                      Перейти в каталог
                    </Link>
                  </div>
                ) : (
                  orders.map((o) => (
                    <div className="order-card" key={o.id}>
                      <div className="order-card-head">
                        <div>
                          <b>Заказ {o.id}</b>
                          <div style={{ fontSize: ".82rem", color: "var(--muted)" }}>{formatDate(o.date)}</div>
                        </div>
                        <span className="order-status">{o.status}</span>
                      </div>
                      {o.items.map((it, idx) => (
                        <div className="order-line" key={idx}>
                          <span>
                            {it.name} <span className="q">×{it.quantity}</span>
                          </span>
                          <span>{formatPrice(it.price * it.quantity)}</span>
                        </div>
                      ))}
                      <div className="summary-row total" style={{ fontSize: "1rem" }}>
                        <span>
                          {o.items.length} {pluralize(o.items.length, ["позиция", "позиции", "позиций"])}
                        </span>
                        <span className="metallic-gold">{formatPrice(o.total)}</span>
                      </div>
                    </div>
                  ))
                )}
              </>
            ) : (
              <>
                <h2 style={{ fontFamily: "var(--font-body)", fontSize: "1.4rem", marginBottom: 20 }}>
                  Мои данные
                </h2>
                <div className="form-card" style={{ maxWidth: 520 }}>
                  <div className="field">
                    <label>Имя</label>
                    <input className="input" value={profile.name} onChange={set("name")} />
                  </div>
                  <div className="field">
                    <label>E-mail</label>
                    <input className="input" value={user.email} readOnly style={{ background: "var(--bg-soft)", color: "var(--muted)" }} />
                  </div>
                  <div className="field">
                    <label>Телефон</label>
                    <input className="input" value={profile.phone} onChange={set("phone")} placeholder="+7 (___) ___-__-__" inputMode="tel" />
                  </div>
                  <div className="field">
                    <label>Адрес доставки</label>
                    <input className="input" value={profile.address} onChange={set("address")} placeholder="Город, улица, дом" />
                  </div>
                  <button className="btn btn-gold btn-lg" type="button" onClick={() => onSave(profile)}>
                    Сохранить изменения
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
