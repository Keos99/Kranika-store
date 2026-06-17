import Link from "next/link";
import { categories } from "@/data/categories";
import { getProducts } from "@/lib/store";
import { CategoryIcon, ArrowRight } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { pluralize } from "@/lib/format";

export function CategoryGrid() {
  const products = getProducts();
  return (
    <section className="section section-soft" id="catalog">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Каталог</span>
          <h2>Категории товаров</h2>
          <p>Восемь направлений премиальной сантехники — от смесителей до комплектующих.</p>
          <div className="divider-gold" />
        </div>

        <div className="cat-grid">
          {categories.map((cat, i) => {
            const count = products.filter((p) => p.category === cat.slug).length;
            return (
              <Reveal key={cat.slug} delay={i * 60}>
                <Link href={`/catalog?category=${cat.slug}`} className="cat-card">
                  <div className="cat-icon">
                    <CategoryIcon name={cat.icon} size={28} />
                  </div>
                  <h3>{cat.title}</h3>
                  <p>{cat.description}</p>
                  <span className="cat-count">
                    {count} {pluralize(count, ["товар", "товара", "товаров"])}
                    <ArrowRight size={14} style={{ display: "inline", verticalAlign: "-2px", marginLeft: 6 }} />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
