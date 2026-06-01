import type { Metadata } from "next";
import Link from "next/link";
import { PackageIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Условия возврата",
  description:
    "Условия возврата и обмена товаров в магазине «Краника»: сроки, порядок возврата денежных средств, перечень невозвратных товаров.",
  alternates: { canonical: "/returns" },
};

export default function ReturnsPage() {
  return (
    <>
      <div className="page-head">
        <div className="container">
          <div className="breadcrumbs" style={{ padding: 0, marginBottom: 12 }}>
            <Link href="/">Главная</Link>
            <span className="sep">/</span>
            <span className="current">Условия возврата</span>
          </div>
          <h1>Условия возврата</h1>
          <p>Возврат и обмен товара в соответствии с законодательством РФ.</p>
        </div>
      </div>

      <div className="container content-page">
        <div className="content-grid">
          <div className="content-prose">
            <h2>Сроки возврата</h2>
            <p>
              Вы можете вернуть товар надлежащего качества в течение <b>14 дней</b> с момента
              получения, если он не был в употреблении, сохранены его товарный вид,
              потребительские свойства, упаковка, пломбы и ярлыки.
            </p>

            <h2>Как оформить возврат</h2>
            <ul>
              <li>Свяжитесь с нами по телефону или e-mail и сообщите номер заказа.</li>
              <li>Заполните заявление на возврат (мы пришлём форму).</li>
              <li>Передайте товар в шоурум или отправьте курьерской службой.</li>
              <li>После проверки мы вернём денежные средства в течение 10 дней.</li>
            </ul>

            <h2>Возврат денежных средств</h2>
            <p>
              Деньги возвращаются тем же способом, которым была произведена оплата. Срок
              зачисления зависит от банка и обычно составляет от 3 до 10 рабочих дней.
            </p>

            <h2>Товары, не подлежащие возврату</h2>
            <p>
              Согласно Постановлению Правительства РФ, не подлежат возврату и обмену товары
              надлежащего качества из следующих категорий:
            </p>
            <ul>
              <li>Изделия, изготовленные или нарезанные по индивидуальным размерам</li>
              <li>Товары санитарно-гигиенического назначения, бывшие в употреблении</li>
            </ul>

            <h2>Товар ненадлежащего качества</h2>
            <p>
              Если вы обнаружили брак или дефект, мы заменим товар или вернём деньги в полном
              объёме, включая стоимость доставки. Подробнее — в разделе{" "}
              <Link href="/warranty" style={{ color: "var(--gold-dark)", fontWeight: 600 }}>
                «Гарантия»
              </Link>
              .
            </p>
          </div>

          <div className="info-card">
            <div className="adv-ico" style={{ margin: "0 0 16px" }}>
              <PackageIcon size={28} />
            </div>
            <h3 style={{ fontFamily: "var(--font-body)", marginBottom: 12 }}>14 дней на возврат</h3>
            <p style={{ color: "var(--ink-soft)", fontSize: ".92rem" }}>
              Простой и прозрачный возврат. Если товар не подошёл — мы поможем оформить возврат
              быстро и без лишних формальностей.
            </p>
            <Link href="/contacts" className="btn btn-gold btn-block" style={{ marginTop: 20 }}>
              Оформить возврат
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
