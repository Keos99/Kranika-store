import type { Metadata } from "next";
import { CartClient } from "./CartClient";

export const metadata: Metadata = {
  title: "Корзина",
  description: "Ваша корзина в премиальном магазине сантехники «Краника».",
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return <CartClient />;
}
