/**
 * Доменные типы магазина «Краника».
 * Держим их в одном месте — это упрощает поддержку и расширение каталога.
 */

export interface Subcategory {
  /** ЧПУ-идентификатор, например "dlya-kuhni" */
  slug: string;
  /** Человекочитаемое название */
  title: string;
}

export interface Category {
  slug: string;
  title: string;
  /** Короткое описание для карточки категории и SEO */
  description: string;
  /** Ключ иконки (см. components/icons/CategoryIcon) */
  icon: CategoryIconKey;
  subcategories: Subcategory[];
}

export type CategoryIconKey =
  | "faucet"
  | "sink"
  | "shower"
  | "bath"
  | "toilet"
  | "kitchen"
  | "accessory"
  | "component";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  /** ЧПУ для страницы товара: /product/<slug> */
  slug: string;
  name: string;
  /** slug категории верхнего уровня */
  category: string;
  /** slug подкатегории */
  subcategory: string;
  price: number;
  /** Старая цена для отображения скидки (необязательно) */
  oldPrice?: number;
  brand: string;
  material: string;
  color: string;
  shortDescription: string;
  description: string;
  specs: ProductSpec[];
  rating: number;
  reviews: number;
  inStock: boolean;
  /** Показывать в блоке «Хиты продаж» */
  bestseller?: boolean;
  /** Метка-бейдж: «Новинка», «-15%» и т.п. */
  badge?: string;
  /**
   * URL изображения товара. Если задан — используется вместо
   * сгенерированной SVG-картинки. Может быть локальной загрузкой
   * (/uploads/...) или внешней ссылкой (https://...).
   */
  image?: string;
}

/** Редактируемая из админки информация о магазине и справочные данные. */
export interface StoreSettings {
  brandName: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  hours: string;
  telegram: string;
  whatsapp: string;
  aboutShort: string;
  mapEmbedSrc: string;
}

/** Безопасное представление администратора (без секретов). */
export interface AdminPublic {
  username: string;
  mustChangePassword: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderCustomer {
  name: string;
  phone: string;
  email: string;
  address: string;
  comment?: string;
}

export interface OrderPayload {
  customer: OrderCustomer;
  items: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
  }>;
  total: number;
}

export interface User {
  name: string;
  email: string;
  phone?: string;
  address?: string;
}

export interface StoredOrder {
  id: string;
  date: string;
  total: number;
  status: string;
  items: Array<{ name: string; quantity: number; price: number }>;
}
