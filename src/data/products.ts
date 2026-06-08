import type { Product, ProductSpec } from "@/types";
import { categoryTitle, subcategoryTitle } from "./categories";

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  КАТАЛОГ ТОВАРОВ «КРАНИКА»
 * ─────────────────────────────────────────────────────────────────────────
 *  Чтобы добавить товар — допишите один объект в массив `seed` ниже.
 *  Обязательные поля: id, slug, name, category, subcategory, price, brand,
 *  material, color, short. Остальное (описание, характеристики, рейтинг)
 *  достраивается автоматически, но при желании переопределяется вручную.
 *
 *  slug категории/подкатегории должен совпадать со значениями в categories.ts.
 */

interface Seed {
  id: string;
  slug: string;
  name: string;
  category: string;
  subcategory: string;
  price: number;
  oldPrice?: number;
  brand: string;
  material: string;
  color: string;
  short: string;
  bestseller?: boolean;
  badge?: string;
  image?: string;
  inStock?: boolean;
  rating?: number;
  reviews?: number;
  country?: string;
  warranty?: string;
  description?: string;
  specs?: ProductSpec[];
}

const seed: Seed[] = [
  // ───────────────── Смесители ─────────────────
  {
    id: "1", slug: "smesitel-aurum-gold", name: "Смеситель для раковины «Aurum Gold»",
    category: "smesiteli", subcategory: "dlya-rakoviny", price: 18900, oldPrice: 22500,
    brand: "Краника", material: "Латунь", color: "Золото", bestseller: true, badge: "-16%",
    short: "Однорычажный смеситель с PVD-покрытием «золото» и керамическим картриджем 35 мм.",
  },
  {
    id: "2", slug: "smesitel-noir-matte", name: "Смеситель для раковины «Noir Matte»",
    category: "smesiteli", subcategory: "dlya-rakoviny", price: 17200,
    brand: "Краника", material: "Латунь", color: "Матовый чёрный",
    short: "Матовое чёрное покрытие, мягкий аэратор и плавный пуск воды.",
  },
  {
    id: "3", slug: "smesitel-kuhnya-pro-chrome", name: "Смеситель для кухни «Pro Chrome»",
    category: "smesiteli", subcategory: "dlya-kuhni", price: 14500,
    brand: "AquaLux", material: "Нержавеющая сталь", color: "Хром",
    short: "Высокий поворотный излив 360° и выдвижной душ-лейка для мойки.",
  },
  {
    id: "4", slug: "smesitel-vanna-onyx", name: "Смеситель для ванны «Onyx»",
    category: "smesiteli", subcategory: "dlya-vanny", price: 21300, bestseller: true,
    brand: "Bravat", material: "Латунь", color: "Матовый чёрный",
    short: "Настенный смеситель с переключателем «ванна/душ» и ручным душем в комплекте.",
  },
  {
    id: "5", slug: "smesitel-dush-eurolux", name: "Смеситель для душа «EuroLux»",
    category: "smesiteli", subcategory: "dlya-dusha", price: 16700,
    brand: "Grohe", material: "Латунь", color: "Хром",
    short: "Надёжный однорычажный смеситель для душевой зоны с защитой от известкового налёта.",
  },
  {
    id: "6", slug: "smesitel-thermolux", name: "Термостатический смеситель «ThermoLux»",
    category: "smesiteli", subcategory: "s-termostatom", price: 32900, badge: "Новинка",
    brand: "Hansgrohe", material: "Латунь", color: "Хром",
    short: "Точная регулировка температуры ±0,5 °C и защита от ожогов SafetyStop.",
  },
  {
    id: "7", slug: "smesitel-invisible", name: "Встраиваемый смеситель «Invisible»",
    category: "smesiteli", subcategory: "skrytogo-montazha", price: 27800,
    brand: "Краника", material: "Латунь", color: "Золото",
    short: "Скрытый монтаж в стену: на поверхности — только лаконичная панель управления.",
  },
  {
    id: "8", slug: "smesitel-royal-gold", name: "Смеситель премиум «Royal Gold»",
    category: "smesiteli", subcategory: "premium-kollekcii", price: 45900, bestseller: true, badge: "Premium",
    brand: "Jacob Delafon", material: "Латунь", color: "Золото",
    short: "Коллекционный смеситель ручной полировки с 24-каратным золотым напылением.",
    warranty: "10 лет",
  },

  // ───────────────── Раковины ─────────────────
  {
    id: "9", slug: "rakovina-stone-round", name: "Накладная раковина «Stone Round»",
    category: "rakoviny", subcategory: "nakladnye", price: 12400, bestseller: true,
    brand: "Краника", material: "Искусственный камень", color: "Белый",
    short: "Круглая накладная чаша из литьевого камня с антибактериальным покрытием.",
  },
  {
    id: "10", slug: "rakovina-ceramic-60", name: "Подвесная раковина «Ceramic 60»",
    category: "rakoviny", subcategory: "podvesnye", price: 8900,
    brand: "AquaLux", material: "Керамика", color: "Белый",
    short: "Классическая подвесная раковина 60 см с глазурью EasyClean.",
  },
  {
    id: "11", slug: "rakovina-inset", name: "Врезная раковина «Inset»",
    category: "rakoviny", subcategory: "vreznye", price: 9700,
    brand: "Bravat", material: "Керамика", color: "Белый",
    short: "Врезная модель для установки в столешницу, тонкие борта 8 мм.",
  },
  {
    id: "12", slug: "rakovina-glass-amber", name: "Чаша-раковина «Glass Amber»",
    category: "rakoviny", subcategory: "chasha-rakovina", price: 14900, badge: "Новинка",
    brand: "Краника", material: "Стекло", color: "Бронза",
    short: "Дизайнерская стеклянная чаша янтарного оттенка из закалённого стекла 19 мм.",
  },
  {
    id: "13", slug: "rakovina-marble", name: "Каменная раковина «Marble»",
    category: "rakoviny", subcategory: "kamennye", price: 26500,
    brand: "Jacob Delafon", material: "Искусственный камень", color: "Белый",
    short: "Раковина под натуральный мрамор, тёплая на ощупь и устойчивая к сколам.",
  },
  {
    id: "14", slug: "rakovina-crystal", name: "Стеклянная раковина «Crystal»",
    category: "rakoviny", subcategory: "steklyannye", price: 11200,
    brand: "AquaLux", material: "Стекло", color: "Хром",
    short: "Прозрачная чаша из хрустального стекла с хромированным донным клапаном.",
  },
  {
    id: "15", slug: "komplekt-lumen-80", name: "Комплект «раковина + тумба Lumen 80»",
    category: "rakoviny", subcategory: "komplekty-s-tumboj", price: 38900, bestseller: true,
    brand: "Краника", material: "Искусственный камень", color: "Белый",
    short: "Готовый комплект: каменная раковина и подвесная тумба 80 см с доводчиками.",
  },

  // ───────────────── Душевые системы ─────────────────
  {
    id: "16", slug: "dushevaya-cascade-gold", name: "Душевая стойка «Cascade Gold»",
    category: "dushevye-sistemy", subcategory: "dushevye-stojki", price: 34500, bestseller: true, badge: "Хит",
    brand: "Краника", material: "Латунь", color: "Золото",
    short: "Стойка с тропическим верхним душем 250 мм, ручной лейкой и смесителем.",
  },
  {
    id: "17", slug: "tropicheskij-rainshower", name: "Тропический душ «Rainshower»",
    category: "dushevye-sistemy", subcategory: "tropicheskie-dushi", price: 29800,
    brand: "Grohe", material: "Нержавеющая сталь", color: "Хром",
    short: "Верхний душ 300 мм с технологией мягких струй DreamSpray.",
  },
  {
    id: "18", slug: "dushevaya-panel-aquapanel", name: "Душевая панель «AquaPanel»",
    category: "dushevye-sistemy", subcategory: "dushevye-paneli", price: 41200,
    brand: "Bravat", material: "Нержавеющая сталь", color: "Матовый чёрный",
    short: "Многофункциональная панель с гидромассажными форсунками и тропическим душем.",
  },
  {
    id: "19", slug: "dushevaya-hidden", name: "Встраиваемая душевая система «Hidden»",
    category: "dushevye-sistemy", subcategory: "skrytyj-montazh", price: 52000, badge: "Premium",
    brand: "Hansgrohe", material: "Латунь", color: "Хром",
    short: "Скрытый монтаж с термостатом: в стене — механика, снаружи — чистые линии.",
    warranty: "7 лет",
  },
  {
    id: "20", slug: "lejka-flexrain", name: "Лейка и шланг «FlexRain»",
    category: "dushevye-sistemy", subcategory: "lejki-i-shlangi", price: 4800,
    brand: "Краника", material: "Латунь", color: "Хром",
    short: "Трёхрежимная ручная лейка с антискрученным шлангом 1,75 м.",
  },
  {
    id: "21", slug: "garnitur-aqua-set", name: "Душевой гарнитур «Aqua Set»",
    category: "dushevye-sistemy", subcategory: "garnitury", price: 9900,
    brand: "AquaLux", material: "Латунь", color: "Хром",
    short: "Комплект: штанга, ручной душ и мыльница — всё для быстрого обновления душа.",
  },

  // ───────────────── Ванны ─────────────────
  {
    id: "22", slug: "vanna-soft-170", name: "Акриловая ванна «Soft 170»",
    category: "vanny", subcategory: "akrilovye", price: 28900, bestseller: true,
    brand: "Краника", material: "Акрил", color: "Белый",
    short: "Прямоугольная ванна 170×75 см из санитарного акрила с усиленным каркасом.",
  },
  {
    id: "23", slug: "vanna-steel-160", name: "Стальная ванна «Steel 160»",
    category: "vanny", subcategory: "stalnye", price: 18700,
    brand: "AquaLux", material: "Сталь", color: "Белый",
    short: "Стальная ванна с титановой эмалью, устойчивой к царапинам и ударам.",
  },
  {
    id: "24", slug: "vanna-cast-iron", name: "Чугунная ванна «Cast»",
    category: "vanny", subcategory: "chugunnye", price: 44900,
    brand: "Jacob Delafon", material: "Чугун", color: "Белый",
    short: "Классическая чугунная ванна с двойным эмалевым покрытием, держит тепло часами.",
    warranty: "25 лет",
  },
  {
    id: "25", slug: "vanna-monolith", name: "Каменная ванна «Monolith»",
    category: "vanny", subcategory: "kamennye-vanny", price: 89000, badge: "Premium",
    brand: "Краника", material: "Искусственный камень", color: "Белый",
    short: "Свободностоящая ванна из литьевого камня, матовая шелковистая поверхность.",
    warranty: "10 лет",
  },
  {
    id: "26", slug: "vanna-oval-free", name: "Свободностоящая ванна «Oval Free»",
    category: "vanny", subcategory: "svobodnostoyashchie", price: 67500, bestseller: true,
    brand: "Bravat", material: "Акрил", color: "Белый",
    short: "Отдельностоящая овальная ванна с переливом и дизайнерским сливом в комплекте.",
  },
  {
    id: "27", slug: "vanna-hydrospa", name: "Гидромассажная ванна «HydroSpa»",
    category: "vanny", subcategory: "gidromassazhnye", price: 124000, badge: "Premium",
    brand: "Hansgrohe", material: "Акрил", color: "Белый",
    short: "8 гидро- и 12 аэромассажных форсунок, подсветка и сенсорная панель управления.",
    warranty: "5 лет",
  },

  // ───────────────── Унитазы и биде ─────────────────
  {
    id: "28", slug: "unitaz-aero-rimless", name: "Подвесной унитаз «Aero Rimless»",
    category: "unitazy-i-bide", subcategory: "podvesnye-unitazy", price: 16900, bestseller: true,
    brand: "Краника", material: "Керамика", color: "Белый",
    short: "Безободковая чаша Rimless, смыв без брызг и сиденье с микролифтом в комплекте.",
  },
  {
    id: "29", slug: "unitaz-floor-compact", name: "Напольный унитаз «Floor Compact»",
    category: "unitazy-i-bide", subcategory: "napolnye", price: 13400,
    brand: "AquaLux", material: "Керамика", color: "Белый",
    short: "Компактный напольный унитаз с косым выпуском и двойным смывом 3/6 л.",
  },
  {
    id: "30", slug: "installyaciya-rapid-sl", name: "Инсталляция «Rapid SL»",
    category: "unitazy-i-bide", subcategory: "installyacii", price: 14900,
    brand: "Grohe", material: "Сталь", color: "Хром",
    short: "Рама-инсталляция с бачком и кнопкой смыва, выдерживает нагрузку до 400 кг.",
  },
  {
    id: "31", slug: "bide-podvesnoe", name: "Биде подвесное «Pure»",
    category: "unitazy-i-bide", subcategory: "bide", price: 15800,
    brand: "Jacob Delafon", material: "Керамика", color: "Белый",
    short: "Подвесное биде в одном стиле с подвесными унитазами серии.",
  },
  {
    id: "32", slug: "gigienicheskij-dush-hygienflow", name: "Гигиенический душ «HygienFlow»",
    category: "unitazy-i-bide", subcategory: "gigienicheskie-dushi", price: 6700,
    brand: "Краника", material: "Латунь", color: "Хром",
    short: "Встроенный смеситель со скрытой подводкой и лейкой с кнопкой запуска.",
  },
  {
    id: "33", slug: "kryshka-smart-seat", name: "Электронная крышка-сиденье «SmartSeat»",
    category: "unitazy-i-bide", subcategory: "kryshki-sidenya", price: 34900, bestseller: true, badge: "Новинка",
    brand: "Bravat", material: "Пластик", color: "Белый",
    short: "Крышка-биде с подогревом сиденья, тёплой водой, сушкой и пультом ДУ.",
  },

  // ───────────────── Кухонная сантехника ─────────────────
  {
    id: "34", slug: "mojka-granite-78", name: "Кухонная мойка «Granite 78»",
    category: "kuhonnaya-santehnika", subcategory: "mojki", price: 15600, bestseller: true,
    brand: "Краника", material: "Искусственный камень", color: "Матовый чёрный",
    short: "Гранитная мойка 78×50 см с большой чашей и крылом для сушки.",
  },
  {
    id: "35", slug: "kuhonnyj-smesitel-pull", name: "Кухонный смеситель «Kitchen Pull»",
    category: "kuhonnaya-santehnika", subcategory: "kuhonnye-smesiteli", price: 12300,
    brand: "AquaLux", material: "Латунь", color: "Хром",
    short: "Смеситель с выдвижным изливом и двумя режимами струи.",
  },
  {
    id: "36", slug: "izmelchitel-grindpro", name: "Измельчитель отходов «GrindPro»",
    category: "kuhonnaya-santehnika", subcategory: "izmelchiteli", price: 21900,
    brand: "Bravat", material: "Нержавеющая сталь", color: "Никель",
    short: "Бытовой диспоузер 0,75 л.с. с защитой от заклинивания и тихой работой.",
  },
  {
    id: "37", slug: "filtr-pureflow", name: "Фильтр для воды «PureFlow»",
    category: "kuhonnaya-santehnika", subcategory: "filtry", price: 8900,
    brand: "Краника", material: "Нержавеющая сталь", color: "Хром",
    short: "Трёхступенчатая система очистки питьевой воды с отдельным краном.",
  },
  {
    id: "38", slug: "dozator-kuhnya-soap", name: "Кухонный дозатор «Soap»",
    category: "kuhonnaya-santehnika", subcategory: "dozatory-kuhnya", price: 2900,
    brand: "AquaLux", material: "Латунь", color: "Золото",
    short: "Встраиваемый дозатор для моющего средства, ёмкость 350 мл.",
  },

  // ───────────────── Аксессуары ─────────────────
  {
    id: "39", slug: "polotencederzhatel-line-gold", name: "Полотенцедержатель «Line Gold»",
    category: "aksessuary", subcategory: "polotencederzhateli", price: 3400, bestseller: true,
    brand: "Краника", material: "Латунь", color: "Золото",
    short: "Прямой держатель 60 см с золотым PVD-покрытием, скрытый крепёж.",
  },
  {
    id: "40", slug: "kryuchok-drop", name: "Крючок «Drop»",
    category: "aksessuary", subcategory: "kryuchki", price: 990,
    brand: "AquaLux", material: "Латунь", color: "Хром",
    short: "Настенный крючок в форме капли — фирменный элемент стиля «Краника».",
  },
  {
    id: "41", slug: "mylnica-glass-cup", name: "Мыльница «Glass Cup»",
    category: "aksessuary", subcategory: "mylnicy", price: 1700,
    brand: "Bravat", material: "Стекло", color: "Хром",
    short: "Стеклянная мыльница на хромированном держателе.",
  },
  {
    id: "42", slug: "dozator-pump-noir", name: "Дозатор для мыла «Pump Noir»",
    category: "aksessuary", subcategory: "dozatory", price: 2600,
    brand: "Краника", material: "Латунь", color: "Матовый чёрный",
    short: "Настенный дозатор жидкого мыла, матовое чёрное покрытие, 300 мл.",
  },
  {
    id: "43", slug: "polka-shelf", name: "Полка стеклянная «Shelf»",
    category: "aksessuary", subcategory: "polki", price: 3100,
    brand: "AquaLux", material: "Стекло", color: "Хром",
    short: "Полка из закалённого стекла на хромированных кронштейнах, 50 см.",
  },
  {
    id: "44", slug: "zerkalo-lumen-mirror", name: "Зеркало с подсветкой «Lumen Mirror»",
    category: "aksessuary", subcategory: "zerkala", price: 12900, bestseller: true, badge: "Новинка",
    brand: "Краника", material: "Алюминий", color: "Серебро",
    short: "Зеркало 80×60 см с LED-подсветкой, антизапотеванием и сенсором.",
  },
  {
    id: "45", slug: "derzhatel-bumagi-roll-gold", name: "Держатель бумаги «Roll Gold»",
    category: "aksessuary", subcategory: "derzhateli-bumagi", price: 2200,
    brand: "Bravat", material: "Латунь", color: "Золото",
    short: "Держатель туалетной бумаги с крышкой, золотое покрытие.",
  },

  // ───────────────── Комплектующие ─────────────────
  {
    id: "46", slug: "sifon-flowtrap", name: "Сифон для раковины «FlowTrap»",
    category: "komplektuyushchie", subcategory: "sifony", price: 1900,
    brand: "Краника", material: "Латунь", color: "Хром",
    short: "Бутылочный сифон с латунным корпусом и доступом для прочистки.",
  },
  {
    id: "47", slug: "podvodka-hose-50", name: "Подводка гибкая «Hose 50»",
    category: "komplektuyushchie", subcategory: "podvodki", price: 450,
    brand: "AquaLux", material: "Нержавеющая сталь", color: "Хром",
    short: "Гибкая подводка для воды 50 см в стальной оплётке, гайка 1/2″.",
  },
  {
    id: "48", slug: "kartridzh-35mm", name: "Картридж керамический 35 мм",
    category: "komplektuyushchie", subcategory: "kartridzhi", price: 690,
    brand: "Краника", material: "Керамика", color: "Белый",
    short: "Сменный керамический картридж для однорычажных смесителей.",
  },
  {
    id: "49", slug: "aerator-saver", name: "Аэратор «Saver»",
    category: "komplektuyushchie", subcategory: "aeratory", price: 380,
    brand: "Bravat", material: "Латунь", color: "Хром",
    short: "Экономящий воду аэратор с резьбой M24, до −40% расхода.",
  },
  {
    id: "50", slug: "kreplenie-fix", name: "Крепление для унитаза «Fix»",
    category: "komplektuyushchie", subcategory: "krepleniya", price: 540,
    brand: "AquaLux", material: "Нержавеющая сталь", color: "Хром",
    short: "Универсальный комплект крепежа для напольных унитазов.",
  },
  {
    id: "51", slug: "uplotniteli-sealkit", name: "Комплект уплотнителей «SealKit»",
    category: "komplektuyushchie", subcategory: "uplotniteli", price: 290,
    brand: "Краника", material: "Резина", color: "Матовый чёрный",
    short: "Набор прокладок и уплотнительных колец для смесителей и сифонов.",
  },
];

/** Достраиваем полноценный Product из «семени». */
function buildProduct(s: Seed): Product {
  const country =
    s.country ?? (s.brand === "Краника" || s.brand === "AquaLux" ? "Россия / ЕС" : "Германия");
  const warranty = s.warranty ?? "3 года";

  const specs: ProductSpec[] = s.specs ?? [
    { label: "Бренд", value: s.brand },
    { label: "Категория", value: categoryTitle(s.category) },
    { label: "Тип", value: subcategoryTitle(s.category, s.subcategory) },
    { label: "Материал", value: s.material },
    { label: "Цвет / покрытие", value: s.color },
    { label: "Гарантия", value: warranty },
    { label: "Страна производства", value: country },
  ];

  const description =
    s.description ??
    `${s.short} Модель «${s.name}» бренда ${s.brand} выполнена из материала «${s.material}» ` +
      `в исполнении «${s.color}». Это премиальное решение для тех, кто ценит надёжность ` +
      `и безупречный внешний вид: качественные материалы, точная сборка и гарантия ${warranty}. ` +
      `Товар сертифицирован и готов к установке.`;

  // Детерминированные рейтинг и число отзывов (без случайности — стабильная гидратация).
  const n = parseInt(s.id, 10) || 1;
  const rating = s.rating ?? Math.round((4.5 + ((n * 13) % 5) / 10) * 10) / 10;
  const reviews = s.reviews ?? ((n * 17) % 120) + 8;

  return {
    id: s.id,
    slug: s.slug,
    name: s.name,
    category: s.category,
    subcategory: s.subcategory,
    price: s.price,
    oldPrice: s.oldPrice,
    brand: s.brand,
    material: s.material,
    color: s.color,
    shortDescription: s.short,
    description,
    specs,
    rating,
    reviews,
    inStock: s.inStock ?? true,
    bestseller: s.bestseller,
    badge: s.badge,
    image: s.image,
  };
}

/**
 * Базовый (встроенный) каталог. На первом запуске копируется в JSON-хранилище
 * (см. src/lib/store.ts), после чего источником правды становится хранилище —
 * это позволяет добавлять и редактировать товары из админки.
 */
export const seedProducts: Product[] = seed.map(buildProduct);

// Экспортируем фабрику и тип «семени» — их использует серверное хранилище/админка.
export { buildProduct };
export type { Seed };

// ─────────────── Выборки (работают над переданным списком) ───────────────

export const findBySlug = (list: Product[], slug: string): Product | undefined =>
  list.find((p) => p.slug === slug);

export const bestsellersFrom = (list: Product[], limit = 8): Product[] =>
  list.filter((p) => p.bestseller).slice(0, limit);

export const byCategory = (list: Product[], category: string): Product[] =>
  list.filter((p) => p.category === category);

/** Похожие товары: та же подкатегория, затем та же категория. */
export const relatedFrom = (list: Product[], product: Product, limit = 4): Product[] => {
  const sameSub = list.filter(
    (p) => p.id !== product.id && p.subcategory === product.subcategory,
  );
  const sameCat = list.filter(
    (p) =>
      p.id !== product.id &&
      p.category === product.category &&
      p.subcategory !== product.subcategory,
  );
  return [...sameSub, ...sameCat].slice(0, limit);
};

/** Уникальные значения для фильтров каталога. */
export const filterOptionsFrom = (list: Product[]) => ({
  brands: Array.from(new Set(list.map((p) => p.brand))).sort(),
  materials: Array.from(new Set(list.map((p) => p.material))).sort(),
  colors: Array.from(new Set(list.map((p) => p.color))).sort(),
  priceRange: {
    min: list.length ? Math.min(...list.map((p) => p.price)) : 0,
    max: list.length ? Math.max(...list.map((p) => p.price)) : 0,
  },
});
