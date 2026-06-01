import type { Metadata } from "next";
import { AccountClient } from "./AccountClient";

export const metadata: Metadata = {
  title: "Личный кабинет",
  description: "Личный кабинет «Краника»: история заказов и данные профиля.",
  robots: { index: false, follow: false },
};

export default function AccountPage() {
  return <AccountClient />;
}
