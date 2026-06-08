"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Logo } from "./Logo";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { categories } from "@/data/categories";
import type { StoreSettings } from "@/types";
import {
  CartIcon,
  ChevronDown,
  CloseIcon,
  MailIcon,
  MenuIcon,
  PhoneIcon,
  SearchIcon,
  UserIcon,
} from "./icons";

export function Header({ settings }: { settings: StoreSettings }) {
  const { totalItems, hydrated } = useCart();
  const telHref = `tel:${settings.phone.replace(/[^+\d]/g, "")}`;
  const { user } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Закрываем меню при смене маршрута.
  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  // Блокируем прокрутку фона при открытом мобильном меню.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  function onSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = searchRef.current?.value.trim() ?? "";
    router.push(q ? `/catalog?q=${encodeURIComponent(q)}` : "/catalog");
    setSearchOpen(false);
  }

  return (
    <>
      {/* Верхняя полоса */}
      <div className="topbar">
        <div className="container">
          <div className="topbar-links">
            <a href={telHref}>
              <PhoneIcon size={14} style={{ display: "inline", verticalAlign: "-2px", marginRight: 6 }} />
              {settings.phone}
            </a>
            <a href={`mailto:${settings.email}`}>
              <MailIcon size={14} style={{ display: "inline", verticalAlign: "-2px", marginRight: 6 }} />
              {settings.email}
            </a>
          </div>
          <div className="topbar-links">
            <Link href="/about">О компании</Link>
            <Link href="/warranty">Гарантия</Link>
            <Link href="/returns">Возврат</Link>
            <Link href="/contacts">Контакты</Link>
          </div>
        </div>
      </div>

      {/* Основной хедер */}
      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        <div className="container header-inner">
          <Logo uid="h" />

          <nav className="nav" aria-label="Главное меню">
            <div className="nav-item">
              <Link href="/" className="nav-link">Главная</Link>
            </div>
            <div className="nav-item">
              <Link href="/catalog" className="nav-link">
                Каталог <ChevronDown size={15} />
              </Link>
              <div className="mega">
                {categories.map((cat) => (
                  <div className="mega-col" key={cat.slug}>
                    <h4>
                      <Link href={`/catalog?category=${cat.slug}`}>{cat.title}</Link>
                    </h4>
                    {cat.subcategories.slice(0, 5).map((sub) => (
                      <Link key={sub.slug} href={`/catalog?category=${cat.slug}&sub=${sub.slug}`}>
                        {sub.title}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className="nav-item">
              <Link href="/about" className="nav-link">О компании</Link>
            </div>
            <div className="nav-item">
              <Link href="/contacts" className="nav-link">Контакты</Link>
            </div>
          </nav>

          <div className="header-actions">
            <button className="icon-btn" aria-label="Поиск" onClick={() => setSearchOpen((s) => !s)} type="button">
              <SearchIcon />
            </button>
            <Link href="/account" className="icon-btn" aria-label={user ? "Личный кабинет" : "Войти"}>
              <UserIcon />
            </Link>
            <Link href="/cart" className="icon-btn" aria-label="Корзина">
              <CartIcon />
              {hydrated && totalItems > 0 && <span className="cart-count">{totalItems}</span>}
            </Link>
            <button className="icon-btn burger" aria-label="Меню" onClick={() => setMenuOpen(true)} type="button">
              <MenuIcon />
            </button>
          </div>
        </div>

        {/* Поиск */}
        {searchOpen && (
          <div className="container" style={{ paddingBottom: 16 }}>
            <form onSubmit={onSearch} role="search">
              <input
                ref={searchRef}
                className="input"
                type="search"
                placeholder="Поиск по каталогу — смеситель, раковина, ванна…"
                aria-label="Поиск по каталогу"
              />
            </form>
          </div>
        )}
      </header>

      {/* Мобильное меню */}
      <div className={`mobile-overlay ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(false)} />
      <aside className={`mobile-nav ${menuOpen ? "open" : ""}`} aria-hidden={!menuOpen}>
        <div className="mobile-head">
          <Logo uid="m" />
          <button className="icon-btn" aria-label="Закрыть" onClick={() => setMenuOpen(false)} type="button">
            <CloseIcon />
          </button>
        </div>

        <form onSubmit={onSearch} role="search" style={{ marginBottom: 12 }}>
          <input ref={searchRef} className="input" type="search" placeholder="Поиск…" aria-label="Поиск" />
        </form>

        <Link href="/" className="mobile-group" style={{ display: "block", padding: "1rem 0.25rem", fontWeight: 600 }}>
          Главная
        </Link>

        {categories.map((cat) => (
          <details className="mobile-group" key={cat.slug}>
            <summary>
              {cat.title} <ChevronDown size={16} />
            </summary>
            <div className="mobile-sub">
              <Link href={`/catalog?category=${cat.slug}`}>Все товары категории</Link>
              {cat.subcategories.map((sub) => (
                <Link key={sub.slug} href={`/catalog?category=${cat.slug}&sub=${sub.slug}`}>
                  {sub.title}
                </Link>
              ))}
            </div>
          </details>
        ))}

        <Link href="/about" className="mobile-group" style={{ display: "block", padding: "1rem 0.25rem", fontWeight: 600 }}>
          О компании
        </Link>
        <Link href="/contacts" className="mobile-group" style={{ display: "block", padding: "1rem 0.25rem", fontWeight: 600 }}>
          Контакты
        </Link>
        <Link href="/account" className="btn btn-gold btn-block" style={{ marginTop: 20 }}>
          {user ? "Личный кабинет" : "Войти / Регистрация"}
        </Link>
      </aside>
    </>
  );
}
