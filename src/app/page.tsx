import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { Advantages } from "@/components/home/Advantages";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { ArrowRight } from "@/components/icons";
import { bestsellersFrom } from "@/data/products";
import { getProducts } from "@/lib/store";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const bestsellers = bestsellersFrom(getProducts(), 8);

  return (
    <>
      <Hero />
      <CategoryGrid />
      <Advantages />

      {/* Хиты продаж */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Выбор покупателей</span>
            <h2>Хиты продаж</h2>
            <p>Самые востребованные модели сезона — проверенное качество и стиль.</p>
            <div className="divider-gold" />
          </div>

          <div className="product-grid">
            {bestsellers.map((p, i) => (
              <Reveal key={p.id} delay={(i % 4) * 70}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: 48 }}>
            <Link href="/catalog" className="btn btn-dark btn-lg">
              Смотреть весь каталог <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Призыв к действию */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="cta-band">
              <span className="eyebrow" style={{ color: "var(--gold-light)" }}>
                Подберём решение под ваш интерьер
              </span>
              <h2>Создайте ванную комнату мечты вместе с «Краника»</h2>
              <p>
                Наши специалисты помогут подобрать сантехнику в едином стиле — от смесителя
                до аксессуаров. Бесплатная консультация и расчёт комплекта.
              </p>
              <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
                <Link href="/catalog" className="btn btn-gold btn-lg">
                  Перейти в каталог <ArrowRight size={18} />
                </Link>
                <Link href="/contacts" className="btn btn-outline btn-lg" style={{ borderColor: "rgba(255,255,255,.4)", color: "#fff" }}>
                  Связаться с нами
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
