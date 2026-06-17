import Link from "next/link";
import { Logo } from "./Logo";
import { categories } from "@/data/categories";
import type { StoreSettings } from "@/types";
import {
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  TelegramIcon,
  WhatsappIcon,
} from "./icons";

export function Footer({ settings }: { settings: StoreSettings }) {
  const year = new Date().getFullYear();
  const telHref = `tel:${settings.phone.replace(/[^+\d]/g, "")}`;

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Logo uid="f" footer />
            <p className="footer-about">{settings.aboutShort}</p>
            <div className="socials">
              <a href={settings.telegram} aria-label="Telegram" target="_blank" rel="noopener noreferrer">
                <TelegramIcon size={18} />
              </a>
              <a href={settings.whatsapp} aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">
                <WhatsappIcon size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4>Каталог</h4>
            {categories.slice(0, 6).map((c) => (
              <Link key={c.slug} href={`/catalog?category=${c.slug}`}>
                {c.title}
              </Link>
            ))}
            <Link href="/catalog">Весь каталог</Link>
          </div>

          <div>
            <h4>Покупателям</h4>
            <Link href="/about">О компании</Link>
            <Link href="/warranty">Гарантия</Link>
            <Link href="/returns">Условия возврата</Link>
            <Link href="/contacts">Контакты</Link>
            <Link href="/account">Личный кабинет</Link>
            <Link href="/cart">Корзина</Link>
          </div>

          <div>
            <h4>Контакты</h4>
            <ul className="footer-contacts">
              <li>
                <PhoneIcon size={18} />
                <a href={telHref}>{settings.phone}</a>
              </li>
              <li>
                <MailIcon size={18} />
                <a href={`mailto:${settings.email}`}>{settings.email}</a>
              </li>
              <li>
                <MapPinIcon size={18} />
                <span>{settings.address}</span>
              </li>
              <li>
                <ClockIcon size={18} />
                <span>{settings.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} «{settings.brandName}». Все права защищены.</span>
          <span>{settings.tagline} · Доставка по России</span>
        </div>
      </div>
    </footer>
  );
}
