import type { Metadata } from "next";
import Link from "next/link";
import { ShieldIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Гарантия",
  description:
    "Гарантийные обязательства магазина «Краника»: сроки гарантии, что покрывается, как оформить гарантийный случай.",
  alternates: { canonical: "/warranty" },
};

export default function WarrantyPage() {
  return (
    <>
      <div className="page-head">
        <div className="container">
          <div className="breadcrumbs" style={{ padding: 0, marginBottom: 12 }}>
            <Link href="/">Главная</Link>
            <span className="sep">/</span>
            <span className="current">Гарантия</span>
          </div>
          <h1>Гарантия</h1>
          <p>Мы уверены в качестве продукции и обеспечиваем официальную гарантию.</p>
        </div>
      </div>

      <div className="container content-page">
        <div className="content-grid">
          <div className="content-prose">
            <h2>Гарантийные сроки</h2>
            <p>
              На всю продукцию «Краника» распространяется официальная гарантия производителя.
              Срок гарантии зависит от категории товара:
            </p>
            <ul>
              <li>Смесители и душевые системы — от 3 до 7 лет</li>
              <li>Картриджи, аэраторы и комплектующие — 1 год</li>
              <li>Раковины и унитазы (керамика, камень) — до 10 лет</li>
              <li>Ванны акриловые и стальные — до 10 лет, чугунные — до 25 лет</li>
              <li>Премиальные коллекции — до 10 лет</li>
            </ul>

            <h2>Что покрывает гарантия</h2>
            <p>Гарантия распространяется на производственные дефекты:</p>
            <ul>
              <li>Дефекты покрытия и материалов</li>
              <li>Неисправность механизмов и картриджей при правильной эксплуатации</li>
              <li>Скрытые заводские дефекты</li>
            </ul>

            <h2>Гарантия не распространяется на случаи</h2>
            <ul>
              <li>Механических повреждений при монтаже или эксплуатации</li>
              <li>Повреждений из-за жёсткой воды без использования фильтров</li>
              <li>Самостоятельного ремонта или установки с нарушением инструкции</li>
              <li>Естественного износа расходных элементов</li>
            </ul>

            <h2>Как оформить гарантийный случай</h2>
            <p>
              Свяжитесь с нами по телефону <a href="tel:+74951234567">+7 (495) 123-45-67</a> или
              напишите на <a href="mailto:info@kranika.ru">info@kranika.ru</a>. Приложите номер
              заказа, фото товара и описание проблемы — мы оперативно примем решение о ремонте,
              замене или возврате средств.
            </p>
          </div>

          <div className="info-card">
            <div className="adv-ico" style={{ margin: "0 0 16px" }}>
              <ShieldIcon size={28} />
            </div>
            <h3 style={{ fontFamily: "var(--font-body)", marginBottom: 12 }}>Гарантия до 25 лет</h3>
            <p style={{ color: "var(--ink-soft)", fontSize: ".92rem" }}>
              Мы дорожим доверием покупателей и берём на себя ответственность за качество каждого
              товара. Сохраняйте чек и гарантийный талон — этого достаточно для обращения.
            </p>
            <Link href="/contacts" className="btn btn-gold btn-block" style={{ marginTop: 20 }}>
              Связаться с поддержкой
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
