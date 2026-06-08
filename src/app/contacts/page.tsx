import type { Metadata } from "next";
import Link from "next/link";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon, TelegramIcon, WhatsappIcon } from "@/components/icons";
import { getSettings } from "@/lib/store";

export const metadata: Metadata = {
  title: "Контакты",
  description:
    "Контакты магазина сантехники «Краника»: телефон, e-mail, шоурум в Москве. Карта проезда и часы работы.",
  alternates: { canonical: "/contacts" },
};

export default function ContactsPage() {
  const s = getSettings();
  const telHref = `tel:${s.phone.replace(/[^+\d]/g, "")}`;
  return (
    <>
      <div className="page-head">
        <div className="container">
          <div className="breadcrumbs" style={{ padding: 0, marginBottom: 12 }}>
            <Link href="/">Главная</Link>
            <span className="sep">/</span>
            <span className="current">Контакты</span>
          </div>
          <h1>Контакты</h1>
          <p>Свяжитесь с нами удобным способом — мы на связи ежедневно.</p>
        </div>
      </div>

      <div className="container content-page">
        <div className="content-grid">
          <div className="info-card">
            <div className="contact-row">
              <div className="ico"><PhoneIcon size={20} /></div>
              <div>
                <div className="lbl">Телефон</div>
                <a className="val" href={telHref}>{s.phone}</a>
              </div>
            </div>
            <div className="contact-row">
              <div className="ico"><MailIcon size={20} /></div>
              <div>
                <div className="lbl">E-mail</div>
                <a className="val" href={`mailto:${s.email}`}>{s.email}</a>
              </div>
            </div>
            <div className="contact-row">
              <div className="ico"><MapPinIcon size={20} /></div>
              <div>
                <div className="lbl">Адрес шоурума</div>
                <div className="val">{s.address}</div>
              </div>
            </div>
            <div className="contact-row">
              <div className="ico"><ClockIcon size={20} /></div>
              <div>
                <div className="lbl">Часы работы</div>
                <div className="val">{s.hours}</div>
              </div>
            </div>

            <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
              <a href={s.telegram} className="btn btn-gold-outline" target="_blank" rel="noopener noreferrer">
                <TelegramIcon size={18} /> Telegram
              </a>
              <a href={s.whatsapp} className="btn btn-gold-outline" target="_blank" rel="noopener noreferrer">
                <WhatsappIcon size={18} /> WhatsApp
              </a>
            </div>
          </div>

          <div>
            <iframe
              className="map-embed"
              title="Карта проезда — Краника"
              src={s.mapEmbedSrc}
              loading="lazy"
            />
            <p style={{ fontSize: ".82rem", color: "var(--muted)", marginTop: 12 }}>
              Шоурум и пункт выдачи заказов в центре Москвы. Бесплатная парковка для покупателей.
            </p>
          </div>
        </div>

        <div className="cta-band" style={{ marginTop: 56 }}>
          <h2>Остались вопросы?</h2>
          <p>Напишите нам на info@kranika.ru или позвоните — поможем с выбором и оформлением заказа.</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href={telHref} className="btn btn-gold btn-lg">Позвонить</a>
            <a href={`mailto:${s.email}`} className="btn btn-outline btn-lg" style={{ borderColor: "rgba(255,255,255,.4)", color: "#fff" }}>
              Написать письмо
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
