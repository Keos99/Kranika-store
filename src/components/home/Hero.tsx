import Link from "next/link";
import { DropMark } from "@/components/Logo";
import { ArrowRight, SparkleIcon } from "@/components/icons";

export function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-content reveal is-visible">
          <span className="eyebrow">
            <SparkleIcon size={14} style={{ display: "inline", verticalAlign: "-2px", marginRight: 6 }} />
            Премиальная сантехника
          </span>
          <h1>
            Премиальная сантехника <br />
            для <span className="metallic-gold">вашего дома</span>
          </h1>
          <p>
            Безупречный стиль, надёжность и металлические акценты. Смесители, раковины,
            ванны и аксессуары, которые превращают ванную комнату в произведение искусства.
          </p>
          <div className="hero-actions">
            <Link href="/catalog" className="btn btn-gold btn-lg">
              Перейти в каталог <ArrowRight size={18} />
            </Link>
            <Link href="/catalog?category=smesiteli&sub=premium-kollekcii" className="btn btn-outline btn-lg">
              Премиальные коллекции
            </Link>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <div className="num metallic-gold">10+</div>
              <div className="lbl">лет на рынке</div>
            </div>
            <div className="hero-stat">
              <div className="num metallic-gold">5 000+</div>
              <div className="lbl">товаров в наличии</div>
            </div>
            <div className="hero-stat">
              <div className="num metallic-gold">100%</div>
              <div className="lbl">оригинальная продукция</div>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-ring" />
          <DropMark uid="hero" className="hero-drop" />
        </div>
      </div>
    </section>
  );
}
