import { GemIcon, HeadsetIcon, ShieldIcon, TruckIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";

const items = [
  {
    icon: ShieldIcon,
    title: "Гарантия до 25 лет",
    text: "Официальная гарантия производителя на всю продукцию и бесплатная замена при браке.",
  },
  {
    icon: TruckIcon,
    title: "Быстрая доставка",
    text: "Доставка по Москве за 1 день и по всей России. Бережная упаковка каждого заказа.",
  },
  {
    icon: GemIcon,
    title: "Премиальное качество",
    text: "Только оригинальная продукция от проверенных брендов и собственных коллекций.",
  },
  {
    icon: HeadsetIcon,
    title: "Поддержка 24/7",
    text: "Консультация по подбору, помощь с установкой и сопровождение после покупки.",
  },
];

export function Advantages() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Почему «Краника»</span>
          <h2>Наши преимущества</h2>
          <div className="divider-gold" />
        </div>

        <div className="adv-grid">
          {items.map((it, i) => {
            const Icon = it.icon;
            return (
              <Reveal key={it.title} delay={i * 80}>
                <div className="adv-item">
                  <div className="adv-ico">
                    <Icon size={28} />
                  </div>
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
