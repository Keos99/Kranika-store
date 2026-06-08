import type { Product } from "@/types";
import { CategoryIcon } from "./icons";
import { categoryBySlug } from "@/data/categories";

/**
 * Премиальная SVG-«фотография» товара.
 * Реальные фото не используются — изображение строится из фирменной
 * металлической композиции, окрашенной в цвет/покрытие товара.
 * variant (0..3) даёт разные ракурсы для галереи на странице товара.
 */
function palette(color: string) {
  switch (color) {
    case "Золото":
      return { a: "#f6e7b4", b: "#d4af37", c: "#a8841d", icon: "#7c5e14", ring: "#d4af37" };
    case "Хром":
    case "Никель":
    case "Серебро":
      return { a: "#ffffff", b: "#d2d2d2", c: "#9a9a9a", icon: "#5d5d5d", ring: "#c0c0c0" };
    case "Матовый чёрный":
      return { a: "#5e5e5e", b: "#2e2e2e", c: "#141414", icon: "#ededed", ring: "#3c3c3c" };
    case "Бронза":
      return { a: "#e8bd8c", b: "#c0823f", c: "#7c4a1e", icon: "#fbe9d6", ring: "#c0823f" };
    case "Белый":
    default:
      return { a: "#ffffff", b: "#eef0f2", c: "#d6dade", icon: "#9aa3ab", ring: "#e0e4e7" };
  }
}

export function ProductImage({
  product,
  variant = 0,
  instanceId,
}: {
  product: Product;
  variant?: number;
  instanceId?: string;
}) {
  // Если у товара задано изображение (загруженный файл или внешняя ссылка) —
  // показываем его. Иначе строим фирменную SVG-композицию.
  if (product.image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />
    );
  }

  const p = palette(product.color);
  const icon = categoryBySlug(product.category)?.icon ?? "component";
  const uid = `${instanceId ?? product.id}-${variant}`;

  // Лёгкие отличия ракурса для галереи.
  const rot = (variant - 1) * 4;
  const scale = 1 + variant * 0.015;
  const bg = [
    { x1: 0, y1: 0, x2: 400, y2: 400 },
    { x1: 400, y1: 0, x2: 0, y2: 400 },
    { x1: 200, y1: 0, x2: 200, y2: 400 },
    { x1: 0, y1: 200, x2: 400, y2: 200 },
  ][variant % 4];

  return (
    <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" role="img"
      aria-label={`Изображение товара: ${product.name}`}>
      <defs>
        <linearGradient id={`bg-${uid}`} x1={bg.x1} y1={bg.y1} x2={bg.x2} y2={bg.y2} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#f3f1ec" />
        </linearGradient>
        <radialGradient id={`glow-${uid}`} cx="0.62" cy="0.3" r="0.7">
          <stop offset="0" stopColor={p.ring} stopOpacity="0.18" />
          <stop offset="1" stopColor={p.ring} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`disc-${uid}`} x1="120" y1="90" x2="290" y2="320" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={p.a} />
          <stop offset="0.5" stopColor={p.b} />
          <stop offset="1" stopColor={p.c} />
        </linearGradient>
        <linearGradient id={`ringg-${uid}`} x1="0" y1="0" x2="400" y2="400" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f6e7b4" />
          <stop offset="0.5" stopColor="#d4af37" />
          <stop offset="1" stopColor="#a8841d" />
        </linearGradient>
      </defs>

      {/* Фон */}
      <rect width="400" height="400" fill={`url(#bg-${uid})`} />
      <rect width="400" height="400" fill={`url(#glow-${uid})`} />

      {/* Декоративное золотое кольцо-орбита */}
      <circle cx="200" cy="200" r="150" fill="none" stroke={`url(#ringg-${uid})`} strokeOpacity="0.35" strokeWidth="1" />
      <circle cx={200 + 150 * Math.cos((rot - 40) * Math.PI / 180)} cy={200 + 150 * Math.sin((rot - 40) * Math.PI / 180)} r="3" fill="#d4af37" />

      {/* Тень-подложка */}
      <ellipse cx="200" cy="318" rx="92" ry="14" fill="#000000" opacity="0.06" />

      <g transform={`rotate(${rot} 200 200) scale(${scale}) translate(${(1 - scale) * 200} ${(1 - scale) * 200})`}>
        {/* Металлический диск-медальон */}
        <circle cx="200" cy="195" r="92" fill={`url(#disc-${uid})`} />
        <circle cx="200" cy="195" r="92" fill="none" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="1.5" />
        <circle cx="200" cy="195" r="80" fill="none" stroke={p.ring} strokeOpacity="0.45" strokeWidth="1" />
        {/* Блик */}
        <path d="M150 150 a70 70 0 0 1 70 -28" fill="none" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" />

        {/* Иконка категории */}
        <g style={{ color: p.icon }}>
          <CategoryIcon name={icon} x={130} y={125} width={140} height={140} strokeWidth={0.85} />
        </g>
      </g>
    </svg>
  );
}
