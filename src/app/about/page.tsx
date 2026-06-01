import type { Metadata } from "next";
import Link from "next/link";
import { GemIcon, ShieldIcon, SparkleIcon, TruckIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "О компании",
  description:
    "«Краника» — премиальный магазин сантехники с более чем 10-летним опытом. Оригинальная продукция, гарантия качества и доставка по всей России.",
  alternates: { canonical: "/about" },
};

const values = [
  { icon: GemIcon, title: "Качество", text: "Только оригинальная сертифицированная продукция от проверенных брендов." },
  { icon: ShieldIcon, title: "Надёжность", text: "Официальная гарантия и поддержка на всех этапах — от выбора до установки." },
  { icon: SparkleIcon, title: "Эстетика", text: "Мы подбираем сантехнику, которая становится украшением интерьера." },
  { icon: TruckIcon, title: "Сервис", text: "Бережная доставка, удобная оплата и внимательная команда поддержки." },
];

export default function AboutPage() {
  return (
    <>
      <div className="page-head">
        <div className="container">
          <div className="breadcrumbs" style={{ padding: 0, marginBottom: 12 }}>
            <Link href="/">Главная</Link>
            <span className="sep">/</span>
            <span className="current">О компании</span>
          </div>
          <h1>О компании «Краника»</h1>
          <p>Премиальная сантехника для тех, кто ценит качество и стиль.</p>
        </div>
      </div>

      <div className="container content-page">
        <div className="content-grid">
          <div className="content-prose">
            <h2>Кто мы</h2>
            <p>
              «Краника» — премиальный интернет-магазин сантехники с более чем десятилетним
              опытом. Мы помогаем создавать ванные комнаты и кухни мечты, предлагая тщательно
              отобранные коллекции смесителей, раковин, ванн, душевых систем и аксессуаров.
            </p>
            <p>
              Название бренда вдохновлено образом чистой металлической капли — символом
              совершенства линий, технологичности и безупречного качества, которые мы вкладываем
              в каждый товар нашего каталога.
            </p>
            <h2>Наш подход</h2>
            <p>
              Мы работаем только с оригинальной продукцией и собственными премиальными
              коллекциями в исполнениях «золото», «хром» и «матовый металл». Каждый заказ
              проходит проверку перед отправкой и бережно упаковывается.
            </p>
            <ul>
              <li>Более 5 000 товаров в наличии</li>
              <li>Доставка по всей России</li>
              <li>Гарантия от 3 до 25 лет в зависимости от категории</li>
              <li>Поддержка и консультации 24/7</li>
            </ul>
          </div>

          <div className="info-card">
            <h3 style={{ fontFamily: "var(--font-body)", marginBottom: 16 }}>Краника в цифрах</h3>
            <div className="hero-stats" style={{ marginTop: 0, gap: "1.5rem 2.5rem" }}>
              <div className="hero-stat">
                <div className="num metallic-gold">10+</div>
                <div className="lbl">лет опыта</div>
              </div>
              <div className="hero-stat">
                <div className="num metallic-gold">5 000+</div>
                <div className="lbl">товаров</div>
              </div>
              <div className="hero-stat">
                <div className="num metallic-gold">50 000+</div>
                <div className="lbl">довольных клиентов</div>
              </div>
              <div className="hero-stat">
                <div className="num metallic-gold">100%</div>
                <div className="lbl">оригинал</div>
              </div>
            </div>
          </div>
        </div>

        <section className="section" style={{ paddingBottom: 0 }}>
          <div className="section-head">
            <span className="eyebrow">Наши ценности</span>
            <h2>Чем мы дорожим</h2>
            <div className="divider-gold" />
          </div>
          <div className="adv-grid">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title} delay={i * 70}>
                  <div className="adv-item">
                    <div className="adv-ico"><Icon size={28} /></div>
                    <h3>{v.title}</h3>
                    <p>{v.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
