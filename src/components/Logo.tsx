import Link from "next/link";
import type { CSSProperties } from "react";

/**
 * Металлическая капля — фирменный знак «Краника».
 * Золотисто-серебряный градиент, аккуратные технологичные линии, блик.
 * uid делает id градиентов уникальными, если знак выводится несколько раз.
 */
export function DropMark({
  uid = "k",
  className,
  size,
  style,
}: {
  uid?: string;
  className?: string;
  size?: number;
  style?: CSSProperties;
}) {
  return (
    <svg
      className={className}
      style={style}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      role="img"
      aria-label="Краника"
    >
      <defs>
        <linearGradient id={`drop-gold-${uid}`} x1="14" y1="6" x2="34" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f3e1a4" />
          <stop offset="0.45" stopColor="#d4af37" />
          <stop offset="1" stopColor="#a8841d" />
        </linearGradient>
        <linearGradient id={`drop-silver-${uid}`} x1="16" y1="10" x2="30" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#dcdcdc" />
          <stop offset="1" stopColor="#9a9a9a" />
        </linearGradient>
      </defs>

      {/* Тело капли */}
      <path
        d="M24 3.5c0 0 13.5 14.2 13.5 24.3A13.5 13.5 0 0 1 24 41.3 13.5 13.5 0 0 1 10.5 27.8C10.5 17.7 24 3.5 24 3.5z"
        fill={`url(#drop-gold-${uid})`}
      />
      {/* Металлический блик */}
      <path
        d="M24 8.5c0 0 8.7 9.6 8.7 18.9a8.7 8.7 0 0 1-2.6 6.2c1.3-1.7 1.6-4.2.4-7.3C28.7 19.5 24 8.5 24 8.5z"
        fill={`url(#drop-silver-${uid})`}
        opacity="0.55"
      />
      <path
        d="M18.5 22c-1.6 3-1.4 6.6.8 9.2"
        stroke="#ffffff"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.75"
      />
    </svg>
  );
}

export function Logo({ uid = "h", footer = false }: { uid?: string; footer?: boolean }) {
  return (
    <Link href="/" className="logo" aria-label="Краника — на главную">
      <DropMark uid={uid} className="logo-mark" />
      <span className="logo-text">
        <span className="logo-name" style={footer ? { color: "#fff" } : undefined}>
          Краника
        </span>
        <span className="logo-tag">Премиальная сантехника</span>
      </span>
    </Link>
  );
}
