import type { Category } from "@/types";

/**
 * Полное дерево категорий каталога «Краника».
 * Добавление новой категории/подкатегории = добавление объекта сюда.
 */
export const categories: Category[] = [
  {
    slug: "smesiteli",
    title: "Смесители",
    description: "Смесители для любой задачи: от классики до скрытого монтажа и термостатов.",
    icon: "faucet",
    subcategories: [
      { slug: "dlya-rakoviny", title: "Для раковины" },
      { slug: "dlya-kuhni", title: "Для кухни" },
      { slug: "dlya-vanny", title: "Для ванны" },
      { slug: "dlya-dusha", title: "Для душа" },
      { slug: "s-termostatom", title: "С термостатом" },
      { slug: "skrytogo-montazha", title: "Скрытого монтажа" },
      { slug: "premium-kollekcii", title: "Премиальные коллекции" },
    ],
  },
  {
    slug: "rakoviny",
    title: "Раковины",
    description: "Накладные, врезные и подвесные раковины из камня, керамики и стекла.",
    icon: "sink",
    subcategories: [
      { slug: "nakladnye", title: "Накладные" },
      { slug: "podvesnye", title: "Подвесные" },
      { slug: "vreznye", title: "Врезные" },
      { slug: "chasha-rakovina", title: "Чаша-раковина" },
      { slug: "kamennye", title: "Каменные" },
      { slug: "steklyannye", title: "Стеклянные" },
      { slug: "komplekty-s-tumboj", title: "Комплекты с тумбой" },
    ],
  },
  {
    slug: "dushevye-sistemy",
    title: "Душевые системы",
    description: "Душевые стойки, тропические души и панели для безупречного душа.",
    icon: "shower",
    subcategories: [
      { slug: "dushevye-stojki", title: "Душевые стойки" },
      { slug: "tropicheskie-dushi", title: "Тропические души" },
      { slug: "dushevye-paneli", title: "Душевые панели" },
      { slug: "skrytyj-montazh", title: "Скрытый монтаж" },
      { slug: "lejki-i-shlangi", title: "Лейки и шланги" },
      { slug: "garnitury", title: "Гарнитуры" },
    ],
  },
  {
    slug: "vanny",
    title: "Ванны",
    description: "Акриловые, стальные, чугунные и свободностоящие ванны премиум-класса.",
    icon: "bath",
    subcategories: [
      { slug: "akrilovye", title: "Акриловые" },
      { slug: "stalnye", title: "Стальные" },
      { slug: "chugunnye", title: "Чугунные" },
      { slug: "kamennye-vanny", title: "Каменные" },
      { slug: "svobodnostoyashchie", title: "Свободностоящие" },
      { slug: "gidromassazhnye", title: "Гидромассажные" },
    ],
  },
  {
    slug: "unitazy-i-bide",
    title: "Унитазы и биде",
    description: "Подвесные и напольные унитазы, инсталляции, биде и электронные крышки.",
    icon: "toilet",
    subcategories: [
      { slug: "podvesnye-unitazy", title: "Подвесные" },
      { slug: "napolnye", title: "Напольные" },
      { slug: "installyacii", title: "Инсталляции" },
      { slug: "bide", title: "Биде" },
      { slug: "gigienicheskie-dushi", title: "Гигиенические души" },
      { slug: "kryshki-sidenya", title: "Крышки-сиденья" },
    ],
  },
  {
    slug: "kuhonnaya-santehnika",
    title: "Кухонная сантехника",
    description: "Мойки, смесители, измельчители, фильтры и дозаторы для кухни.",
    icon: "kitchen",
    subcategories: [
      { slug: "mojki", title: "Мойки" },
      { slug: "kuhonnye-smesiteli", title: "Смесители" },
      { slug: "izmelchiteli", title: "Измельчители" },
      { slug: "filtry", title: "Фильтры" },
      { slug: "dozatory-kuhnya", title: "Дозаторы" },
    ],
  },
  {
    slug: "aksessuary",
    title: "Аксессуары",
    description: "Полотенцедержатели, полки, зеркала и аксессуары для ванной комнаты.",
    icon: "accessory",
    subcategories: [
      { slug: "polotencederzhateli", title: "Полотенцедержатели" },
      { slug: "kryuchki", title: "Крючки" },
      { slug: "mylnicy", title: "Мыльницы" },
      { slug: "dozatory", title: "Дозаторы" },
      { slug: "polki", title: "Полки" },
      { slug: "zerkala", title: "Зеркала" },
      { slug: "derzhateli-bumagi", title: "Держатели бумаги" },
    ],
  },
  {
    slug: "komplektuyushchie",
    title: "Комплектующие",
    description: "Сифоны, подводки, картриджи, аэраторы и крепёж для ремонта и установки.",
    icon: "component",
    subcategories: [
      { slug: "sifony", title: "Сифоны" },
      { slug: "podvodki", title: "Подводки" },
      { slug: "kartridzhi", title: "Картриджи" },
      { slug: "aeratory", title: "Аэраторы" },
      { slug: "krepleniya", title: "Крепления" },
      { slug: "uplotniteli", title: "Уплотнители" },
    ],
  },
];

/** Быстрый доступ к категории по slug. */
export const categoryBySlug = (slug: string): Category | undefined =>
  categories.find((c) => c.slug === slug);

/** Название категории по slug (с запасным значением). */
export const categoryTitle = (slug: string): string =>
  categoryBySlug(slug)?.title ?? slug;

/** Название подкатегории по slug категории и slug подкатегории. */
export const subcategoryTitle = (categorySlug: string, subSlug: string): string => {
  const cat = categoryBySlug(categorySlug);
  return cat?.subcategories.find((s) => s.slug === subSlug)?.title ?? subSlug;
};
