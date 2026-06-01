"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { CartIcon, CheckIcon } from "@/components/icons";
import { formatPrice } from "@/lib/format";
import type { OrderPayload } from "@/types";

const FREE_DELIVERY_FROM = 5000;
const DELIVERY_COST = 590;

interface Errors {
  name?: string;
  phone?: string;
  email?: string;
  address?: string;
}

export function CheckoutClient() {
  const { items, hydrated, totalPrice, totalItems, clear } = useCart();
  const { user, addOrder } = useAuth();

  const [form, setForm] = useState({ name: "", phone: "", email: "", address: "", comment: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [orderId, setOrderId] = useState<string>("");
  const [serverNote, setServerNote] = useState<string>("");

  // Подставляем данные из личного кабинета.
  useEffect(() => {
    if (user) {
      setForm((f) => ({
        ...f,
        name: f.name || user.name || "",
        email: f.email || user.email || "",
        phone: f.phone || user.phone || "",
        address: f.address || user.address || "",
      }));
    }
  }, [user]);

  const delivery = totalPrice >= FREE_DELIVERY_FROM ? 0 : DELIVERY_COST;
  const grandTotal = totalPrice + delivery;

  function validate(): boolean {
    const e: Errors = {};
    if (!form.name.trim()) e.name = "Укажите имя";
    if (!form.phone.trim()) e.phone = "Укажите телефон";
    else if (!/^[+()\d\s-]{7,}$/.test(form.phone)) e.phone = "Проверьте номер телефона";
    if (!form.email.trim()) e.email = "Укажите e-mail";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Проверьте e-mail";
    if (!form.address.trim()) e.address = "Укажите адрес доставки";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    if (!validate() || items.length === 0) return;

    setStatus("sending");
    const payload: OrderPayload = {
      customer: { ...form },
      items: items.map((i) => ({
        id: i.product.id,
        name: i.product.name,
        price: i.product.price,
        quantity: i.quantity,
      })),
      total: grandTotal,
    };

    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || "Ошибка отправки");

      const id = data.orderId || `KR-${Date.now().toString().slice(-6)}`;
      setOrderId(id);
      setServerNote(data.note || "");

      // Сохраняем заказ в историю личного кабинета (если авторизован).
      addOrder({
        id,
        date: new Date().toISOString(),
        total: grandTotal,
        status: "Принят в обработку",
        items: payload.items.map((i) => ({ name: i.name, quantity: i.quantity, price: i.price })),
      });

      clear();
      setStatus("success");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setServerNote(err instanceof Error ? err.message : "Неизвестная ошибка");
      setStatus("error");
    }
  }

  // Успех
  if (status === "success") {
    return (
      <div className="container">
        <div className="success">
          <div className="success-ico">
            <CheckIcon size={48} />
          </div>
          <h1>Ваш заказ успешно отправлен!</h1>
          <p>
            Спасибо за заказ в «Краника»! Номер вашего заказа — <b>{orderId}</b>. Мы отправили
            детали менеджеру и свяжемся с вами в ближайшее время для подтверждения.
          </p>
          {serverNote && (
            <p style={{ fontSize: ".82rem", color: "var(--muted)" }}>{serverNote}</p>
          )}
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/catalog" className="btn btn-gold btn-lg">
              Продолжить покупки
            </Link>
            <Link href="/account" className="btn btn-outline btn-lg">
              Мои заказы
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Пустая корзина
  if (hydrated && items.length === 0) {
    return (
      <div className="container">
        <div className="empty" style={{ padding: "100px 20px" }}>
          <CartIcon size={64} />
          <h1 style={{ fontFamily: "var(--font-body)", fontSize: "1.6rem", margin: "1rem 0 .5rem" }}>
            Корзина пуста
          </h1>
          <p>Добавьте товары, чтобы оформить заказ.</p>
          <Link href="/catalog" className="btn btn-gold btn-lg" style={{ marginTop: 20 }}>
            Перейти в каталог
          </Link>
        </div>
      </div>
    );
  }

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <>
      <div className="page-head">
        <div className="container">
          <div className="breadcrumbs" style={{ padding: 0, marginBottom: 12 }}>
            <Link href="/">Главная</Link>
            <span className="sep">/</span>
            <Link href="/cart">Корзина</Link>
            <span className="sep">/</span>
            <span className="current">Оформление</span>
          </div>
          <h1>Оформление заказа</h1>
          <p>Заполните данные — заказ будет отправлен менеджеру на info@kranika.ru.</p>
        </div>
      </div>

      <div className="container">
        <form className="checkout-layout" onSubmit={onSubmit} noValidate>
          <div className="form-card">
            <h3>Контактные данные</h3>

            <div className="field">
              <label htmlFor="name">Имя и фамилия <span className="req">*</span></label>
              <input id="name" className="input" value={form.name} onChange={set("name")} placeholder="Иван Иванов" autoComplete="name" />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="phone">Телефон <span className="req">*</span></label>
                <input id="phone" className="input" value={form.phone} onChange={set("phone")} placeholder="+7 (___) ___-__-__" autoComplete="tel" inputMode="tel" />
                {errors.phone && <span className="field-error">{errors.phone}</span>}
              </div>
              <div className="field">
                <label htmlFor="email">E-mail <span className="req">*</span></label>
                <input id="email" className="input" value={form.email} onChange={set("email")} placeholder="you@example.com" autoComplete="email" inputMode="email" />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>
            </div>

            <div className="field">
              <label htmlFor="address">Адрес доставки <span className="req">*</span></label>
              <input id="address" className="input" value={form.address} onChange={set("address")} placeholder="Город, улица, дом, квартира" autoComplete="street-address" />
              {errors.address && <span className="field-error">{errors.address}</span>}
            </div>

            <div className="field">
              <label htmlFor="comment">Комментарий к заказу</label>
              <textarea id="comment" className="textarea" value={form.comment} onChange={set("comment")} placeholder="Пожелания по доставке, время звонка и т.д." />
            </div>

            {status === "error" && (
              <p className="field-error" style={{ marginBottom: 12 }}>
                Не удалось отправить заказ: {serverNote}. Попробуйте ещё раз или позвоните нам.
              </p>
            )}

            <button className="btn btn-gold btn-block btn-lg" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Отправляем…" : "Отправить заказ"}
            </button>
          </div>

          {/* Сводка заказа */}
          <aside className="summary">
            <h3>Ваш заказ</h3>
            {items.map(({ product, quantity }) => (
              <div className="order-line" key={product.id}>
                <span>
                  {product.name} <span className="q">×{quantity}</span>
                </span>
                <span style={{ whiteSpace: "nowrap" }}>{formatPrice(product.price * quantity)}</span>
              </div>
            ))}
            <div className="summary-row" style={{ borderTop: "1px solid var(--line)", marginTop: 8, paddingTop: 12 }}>
              <span>Товары ({totalItems})</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            <div className="summary-row">
              <span>Доставка</span>
              <span>{delivery === 0 ? "Бесплатно" : formatPrice(delivery)}</span>
            </div>
            <div className="summary-row total">
              <span>Итого</span>
              <span className="metallic-gold">{formatPrice(grandTotal)}</span>
            </div>
          </aside>
        </form>
      </div>
    </>
  );
}
