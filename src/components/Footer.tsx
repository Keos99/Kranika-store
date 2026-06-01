import Link from "next/link";
import { Logo } from "./Logo";
import { categories } from "@/data/categories";
import {
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  TelegramIcon,
  WhatsappIcon,
} from "./icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Logo uid="f" footer />
            <p className="footer-about">
              «Краника» — премиальная сантехника для вашего дома. Тщательно отобранные
              коллекции смесителей, раковин, ванн и аксессуаров с гарантией качества
              и доставкой по всей России.
            </p>
            <div className="socials">
              <a href="https://t.me/kranika" aria-label="Telegram" target="_blank" rel="noopener noreferrer">
                <TelegramIcon size={18} />
              </a>
              <a href="https://wa.me/74951234567" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">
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
                <a href="tel:+74951234567">+7 (495) 123-45-67</a>
              </li>
              <li>
                <MailIcon size={18} />
                <a href="mailto:info@kranika.ru">info@kranika.ru</a>
              </li>
              <li>
                <MapPinIcon size={18} />
                <span>Москва, ул. Сантехническая, 12, шоурум</span>
              </li>
              <li>
                <ClockIcon size={18} />
                <span>Ежедневно с 9:00 до 21:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} «Краника». Все права защищены.</span>
          <span>Премиальная сантехника · Доставка по России</span>
        </div>
      </div>
    </footer>
  );
}
