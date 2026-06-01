"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/types";
import { ProductImage } from "./ProductImage";
import { CheckIcon, HeartIcon, PlusIcon } from "./icons";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { formatPrice } from "@/lib/format";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { notify } = useToast();
  const [added, setAdded] = useState(false);

  const pct = Math.round((product.rating / 5) * 100);
  const href = `/product/${product.slug}`;

  function handleAdd() {
    addItem(product);
    notify(`«${product.name}» добавлен в корзину`);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  }

  return (
    <article className="card">
      <div className="card-media">
        <Link href={href} aria-label={product.name}>
          <ProductImage product={product} />
        </Link>
        <div className="card-badges">
          {product.badge && (
            <span className={`badge ${product.badge.includes("%") ? "badge-sale" : "badge-gold"}`}>
              {product.badge}
            </span>
          )}
        </div>
        <button className="card-fav" aria-label="В избранное" type="button">
          <HeartIcon size={18} />
        </button>
      </div>

      <div className="card-body">
        <span className="card-brand">{product.brand}</span>
        <Link href={href} className="card-title">
          {product.name}
        </Link>
        <p className="card-desc">{product.shortDescription}</p>

        <div className="card-rating">
          <span className="stars" style={{ ["--pct" as string]: `${pct}%` }} />
          <span>
            {product.rating.toFixed(1)} · {product.reviews}
          </span>
        </div>

        <div className="card-foot">
          <span className="price">
            <span className="price-now">{formatPrice(product.price)}</span>
            {product.oldPrice && <span className="price-old">{formatPrice(product.oldPrice)}</span>}
          </span>
          <button
            className={`card-add ${added ? "added" : ""}`}
            onClick={handleAdd}
            aria-label="Добавить в корзину"
            type="button"
          >
            {added ? <CheckIcon size={20} /> : <PlusIcon size={20} />}
          </button>
        </div>
      </div>
    </article>
  );
}
