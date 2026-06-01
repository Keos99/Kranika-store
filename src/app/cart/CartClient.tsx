"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { ProductImage } from "@/components/ProductImage";
import { ArrowRight, CartIcon, MinusIcon, PlusIcon, TrashIcon } from "@/components/icons";
import { formatPrice, pluralize } from "@/lib/format";

const FREE_DELIVERY_FROM = 5000;
const DELIVERY_COST = 590;

export function CartClient() {
  const { items, hydrated, setQuantity, removeItem, totalItems, totalPrice } = useCart();

  if (!hydrated) {
    return (
      <div className="container" style={{ padding: "80px 0", textAlign: "center", color: "var(--muted)" }}>
        Загружаем корзину…
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container">
        <div className="empty" style={{ padding: "100px 20px" }}>
          <CartIcon size={64} />
          <h1 style={{ fontFamily: "var(--font-body)", fontSize: "1.6rem", margin: "1rem 0 .5rem" }}>
            Корзина пуста
          </h1>
          <p>Добавьте товары из каталога, чтобы оформить заказ.</p>
          <Link href="/catalog" className="btn btn-gold btn-lg" style={{ marginTop: 20 }}>
            Перейти в каталог <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    );
  }

  const delivery = totalPrice >= FREE_DELIVERY_FROM ? 0 : DELIVERY_COST;
  const grandTotal = totalPrice + delivery;

  return (
    <>
      <div className="page-head">
        <div className="container">
          <div className="breadcrumbs" style={{ padding: 0, marginBottom: 12 }}>
            <Link href="/">Главная</Link>
            <span className="sep">/</span>
            <span className="current">Корзина</span>
          </div>
          <h1>Корзина</h1>
          <p>
            {totalItems} {pluralize(totalItems, ["товар", "товара", "товаров"])} на сумму{" "}
            {formatPrice(totalPrice)}
          </p>
        </div>
      </div>

      <div className="container">
        <div className="cart-layout">
          <div>
            {items.map(({ product, quantity }) => (
              <div className="cart-item" key={product.id}>
                <Link href={`/product/${product.slug}`} className="cart-item-media">
                  <ProductImage product={product} instanceId={`cart-${product.id}`} />
                </Link>

                <div>
                  <Link href={`/product/${product.slug}`} className="cart-item-title">
                    {product.name}
                  </Link>
                  <div className="cart-item-meta">
                    {product.brand} · {product.color} · {formatPrice(product.price)} / шт.
                  </div>
                  <div className="cart-item-controls" style={{ marginTop: 12 }}>
                    <div className="qty">
                      <button onClick={() => setQuantity(product.id, quantity - 1)} aria-label="Меньше" type="button">
                        <MinusIcon size={15} />
                      </button>
                      <span>{quantity}</span>
                      <button onClick={() => setQuantity(product.id, quantity + 1)} aria-label="Больше" type="button">
                        <PlusIcon size={15} />
                      </button>
                    </div>
                    <button className="remove-btn" onClick={() => removeItem(product.id)} type="button"
                      style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: ".85rem" }}>
                      <TrashIcon size={16} /> Удалить
                    </button>
                  </div>
                </div>

                <div className="cart-item-price">{formatPrice(product.price * quantity)}</div>
              </div>
            ))}

            <div style={{ marginTop: 24 }}>
              <Link href="/catalog" className="btn btn-outline">
                ← Продолжить покупки
              </Link>
            </div>
          </div>

          {/* Итоги */}
          <aside className="summary">
            <h3>Ваш заказ</h3>
            <div className="summary-row">
              <span>Товары ({totalItems})</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            <div className="summary-row">
              <span>Доставка</span>
              <span>{delivery === 0 ? "Бесплатно" : formatPrice(delivery)}</span>
            </div>
            {delivery > 0 && (
              <p style={{ fontSize: ".78rem", color: "var(--muted)", margin: ".25rem 0 0" }}>
                Бесплатная доставка от {formatPrice(FREE_DELIVERY_FROM)}
              </p>
            )}
            <div className="summary-row total">
              <span>Итого</span>
              <span className="metallic-gold">{formatPrice(grandTotal)}</span>
            </div>

            <Link href="/checkout" className="btn btn-gold btn-block btn-lg" style={{ marginTop: 20 }}>
              Оформить заказ <ArrowRight size={18} />
            </Link>
            <p style={{ fontSize: ".78rem", color: "var(--muted)", textAlign: "center", marginTop: 12 }}>
              Нажимая «Оформить заказ», вы соглашаетесь с условиями обработки данных.
            </p>
          </aside>
        </div>
      </div>
    </>
  );
}
