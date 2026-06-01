"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Product } from "@/types";
import { ProductImage } from "@/components/ProductImage";
import {
  CartIcon,
  CheckIcon,
  HeartIcon,
  MinusIcon,
  PlusIcon,
  ShieldIcon,
  TruckIcon,
  PackageIcon,
} from "@/components/icons";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { formatPrice } from "@/lib/format";

export function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { notify } = useToast();
  const router = useRouter();
  const [variant, setVariant] = useState(0);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<"specs" | "desc">("specs");
  const [added, setAdded] = useState(false);

  const pct = Math.round((product.rating / 5) * 100);

  function handleAdd() {
    addItem(product, qty);
    notify(`«${product.name}» (${qty} шт.) в корзине`);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  }

  function buyNow() {
    addItem(product, qty);
    router.push("/cart");
  }

  return (
    <>
      <div className="product-layout">
        {/* Галерея */}
        <div>
          <div className="gallery-main">
            <ProductImage product={product} variant={variant} instanceId={`main-${product.id}`} />
          </div>
          <div className="gallery-thumbs">
            {[0, 1, 2, 3].map((v) => (
              <button
                key={v}
                className={`gallery-thumb ${v === variant ? "active" : ""}`}
                onClick={() => setVariant(v)}
                aria-label={`Ракурс ${v + 1}`}
                type="button"
              >
                <ProductImage product={product} variant={v} instanceId={`thumb-${product.id}-${v}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Информация */}
        <div className="product-info">
          <div className="brand">{product.brand}</div>
          <h1>{product.name}</h1>

          <div className="product-meta">
            <span className="card-rating" style={{ margin: 0 }}>
              <span className="stars" style={{ ["--pct" as string]: `${pct}%` }} />
              <span style={{ marginLeft: 6 }}>
                {product.rating.toFixed(1)} · {product.reviews} отзывов
              </span>
            </span>
            <span>Артикул: KR-{product.id.padStart(4, "0")}</span>
          </div>

          <div className="product-price-row">
            <span className="now">{formatPrice(product.price)}</span>
            {product.oldPrice && <span className="old">{formatPrice(product.oldPrice)}</span>}
            {product.oldPrice && (
              <span className="badge badge-sale">
                −{Math.round((1 - product.price / product.oldPrice) * 100)}%
              </span>
            )}
          </div>

          <p className="product-lead">{product.shortDescription}</p>

          {product.inStock && (
            <div className="stock" style={{ marginBottom: 20 }}>
              <span className="dot" /> В наличии — готов к отправке
            </div>
          )}

          <div className="product-actions">
            <div className="qty">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Меньше" type="button">
                <MinusIcon size={16} />
              </button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} aria-label="Больше" type="button">
                <PlusIcon size={16} />
              </button>
            </div>

            <button className="btn btn-gold btn-lg" onClick={handleAdd} type="button" style={{ flex: 1, minWidth: 200 }}>
              {added ? <CheckIcon size={18} /> : <CartIcon size={18} />}
              {added ? "Добавлено" : "Добавить в корзину"}
            </button>

            <button className="icon-btn" aria-label="В избранное" type="button" style={{ border: "1.5px solid var(--line)" }}>
              <HeartIcon />
            </button>
          </div>

          <button className="btn btn-dark btn-block" onClick={buyNow} type="button" style={{ marginBottom: 24 }}>
            Купить сейчас
          </button>

          <div className="product-perks">
            <div className="product-perk">
              <TruckIcon size={20} /> Доставка по Москве за 1 день, по России — 2–7 дней
            </div>
            <div className="product-perk">
              <ShieldIcon size={20} /> Официальная гарантия и сертификаты качества
            </div>
            <div className="product-perk">
              <PackageIcon size={20} /> Бережная упаковка и проверка перед отправкой
            </div>
          </div>
        </div>
      </div>

      {/* Табы: характеристики / описание */}
      <section style={{ paddingBlock: 16, maxWidth: 820 }}>
        <div className="tabs">
          <button className={`tab ${tab === "specs" ? "active" : ""}`} onClick={() => setTab("specs")} type="button">
            Характеристики
          </button>
          <button className={`tab ${tab === "desc" ? "active" : ""}`} onClick={() => setTab("desc")} type="button">
            Описание
          </button>
        </div>

        {tab === "specs" ? (
          <table className="specs-table">
            <tbody>
              {product.specs.map((s) => (
                <tr key={s.label}>
                  <td>{s.label}</td>
                  <td>{s.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="prose">{product.description}</p>
        )}
      </section>
    </>
  );
}
