import fs from "fs";
import path from "path";
import crypto from "crypto";
import type { Product, StoreSettings, AdminPublic } from "@/types";
import { seedProducts, buildProduct, type Seed } from "@/data/products";
import { uniqueSlug } from "@/lib/slugify";

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  СЕРВЕРНОЕ ХРАНИЛИЩЕ (только Node, использует fs).
 * ─────────────────────────────────────────────────────────────────────────
 *  Данные, управляемые из админки, хранятся в JSON-файлах каталога /data:
 *    data/products.json  — каталог товаров (на 1-м запуске копируется из seed)
 *    data/settings.json  — информация о магазине и справочные данные
 *    data/admin.json     — учётные данные администратора (хеш пароля, сессия)
 *
 *  Подходит для self-hosted Node-деплоя (`next start`). На serverless-платформах
 *  с read-only ФС (например, Vercel) замените на внешнюю БД/хранилище.
 *
 *  ВАЖНО: не импортировать из клиентских компонентов.
 */

const DATA_DIR = path.join(process.cwd(), "data");
const PRODUCTS_FILE = path.join(DATA_DIR, "products.json");
const SETTINGS_FILE = path.join(DATA_DIR, "settings.json");
const ADMIN_FILE = path.join(DATA_DIR, "admin.json");
// Загруженные изображения хранятся вне public/ и отдаются через /api/uploads/[name],
// т.к. в production Next отдаёт только те файлы public/, что были на момент сборки.
export const UPLOADS_DIR = path.join(DATA_DIR, "uploads");

function ensureDir(dir: string) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function readJson<T>(file: string): T | null {
  try {
    return JSON.parse(fs.readFileSync(file, "utf-8")) as T;
  } catch {
    return null;
  }
}

function writeJson(file: string, data: unknown) {
  ensureDir(path.dirname(file));
  fs.writeFileSync(file, JSON.stringify(data, null, 2), "utf-8");
}

// ─────────────────────────── ТОВАРЫ ───────────────────────────

export function getProducts(): Product[] {
  const existing = readJson<Product[]>(PRODUCTS_FILE);
  if (existing && Array.isArray(existing)) return existing;
  // Первый запуск — инициализируем из встроенного каталога.
  writeJson(PRODUCTS_FILE, seedProducts);
  return seedProducts;
}

function saveProducts(list: Product[]) {
  writeJson(PRODUCTS_FILE, list);
}

export interface ProductInput {
  name: string;
  category: string;
  subcategory: string;
  price: number;
  oldPrice?: number;
  brand: string;
  material: string;
  color: string;
  short: string;
  description?: string;
  badge?: string;
  bestseller?: boolean;
  inStock?: boolean;
  image?: string;
}

function nextId(list: Product[]): string {
  const max = list.reduce((m, p) => Math.max(m, parseInt(p.id, 10) || 0), 0);
  return String(max + 1);
}

export function createProduct(input: ProductInput): Product {
  const list = getProducts();
  const id = nextId(list);
  const taken = new Set(list.map((p) => p.slug));
  const slug = uniqueSlug(input.name, taken);

  const seed: Seed = {
    id,
    slug,
    name: input.name,
    category: input.category,
    subcategory: input.subcategory,
    price: input.price,
    oldPrice: input.oldPrice,
    brand: input.brand,
    material: input.material,
    color: input.color,
    short: input.short,
    description: input.description || undefined,
    badge: input.badge || undefined,
    bestseller: input.bestseller,
    inStock: input.inStock ?? true,
    image: input.image || undefined,
  };

  const product = buildProduct(seed);
  list.push(product);
  saveProducts(list);
  return product;
}

export function updateProduct(id: string, input: ProductInput): Product | null {
  const list = getProducts();
  const idx = list.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  const prev = list[idx];

  // Slug сохраняем прежним (чтобы не ломать ссылки); рейтинг/отзывы переносим.
  const seed: Seed = {
    id: prev.id,
    slug: prev.slug,
    name: input.name,
    category: input.category,
    subcategory: input.subcategory,
    price: input.price,
    oldPrice: input.oldPrice,
    brand: input.brand,
    material: input.material,
    color: input.color,
    short: input.short,
    description: input.description || undefined,
    badge: input.badge || undefined,
    bestseller: input.bestseller,
    inStock: input.inStock ?? true,
    image: input.image || undefined,
    rating: prev.rating,
    reviews: prev.reviews,
  };

  const product = buildProduct(seed);
  list[idx] = product;
  saveProducts(list);
  return product;
}

export function deleteProduct(id: string): boolean {
  const list = getProducts();
  const next = list.filter((p) => p.id !== id);
  if (next.length === list.length) return false;
  saveProducts(next);
  return true;
}

export function getProductById(id: string): Product | undefined {
  return getProducts().find((p) => p.id === id);
}

// ─────────────────────────── НАСТРОЙКИ ───────────────────────────

const DEFAULT_SETTINGS: StoreSettings = {
  brandName: "Краника",
  tagline: "Премиальная сантехника",
  phone: "+7 (495) 123-45-67",
  email: "info@kranika.ru",
  address: "Москва, ул. Сантехническая, 12",
  hours: "Ежедневно с 9:00 до 21:00",
  telegram: "https://t.me/kranika",
  whatsapp: "https://wa.me/74951234567",
  aboutShort:
    "«Краника» — премиальная сантехника для вашего дома. Тщательно отобранные коллекции смесителей, раковин, ванн и аксессуаров с гарантией качества и доставкой по всей России.",
  mapEmbedSrc:
    "https://www.openstreetmap.org/export/embed.html?bbox=37.58%2C55.74%2C37.66%2C55.77&layer=mapnik&marker=55.7558%2C37.6173",
};

export function getSettings(): StoreSettings {
  const saved = readJson<Partial<StoreSettings>>(SETTINGS_FILE);
  return { ...DEFAULT_SETTINGS, ...(saved ?? {}) };
}

export function saveSettings(input: Partial<StoreSettings>): StoreSettings {
  const merged = { ...getSettings(), ...input };
  writeJson(SETTINGS_FILE, merged);
  return merged;
}

// ─────────────────────────── АДМИНИСТРАТОР ───────────────────────────

interface AdminRecord {
  username: string;
  salt: string;
  hash: string;
  mustChangePassword: boolean;
  session: string | null;
}

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString("hex");
}

function makeAdmin(username: string, password: string, mustChange: boolean): AdminRecord {
  const salt = crypto.randomBytes(16).toString("hex");
  return { username, salt, hash: hashPassword(password, salt), mustChangePassword: mustChange, session: null };
}

function getAdminRecord(): AdminRecord {
  const saved = readJson<AdminRecord>(ADMIN_FILE);
  if (saved && saved.username) return saved;
  // Первый запуск — учётка по умолчанию admin/admin со сменой пароля.
  const fresh = makeAdmin("admin", "admin", true);
  writeJson(ADMIN_FILE, fresh);
  return fresh;
}

function saveAdminRecord(record: AdminRecord) {
  writeJson(ADMIN_FILE, record);
}

export function getPublicAdmin(): AdminPublic {
  const a = getAdminRecord();
  return { username: a.username, mustChangePassword: a.mustChangePassword };
}

export function verifyCredentials(username: string, password: string): boolean {
  const a = getAdminRecord();
  if (a.username !== username) return false;
  const candidate = hashPassword(password, a.salt);
  const expected = a.hash;
  // Сравнение постоянного времени.
  const cb = Buffer.from(candidate, "hex");
  const eb = Buffer.from(expected, "hex");
  return cb.length === eb.length && crypto.timingSafeEqual(cb, eb);
}

/** Создаёт новую сессию и возвращает её токен. */
export function startSession(): string {
  const a = getAdminRecord();
  const token = crypto.randomBytes(32).toString("hex");
  a.session = token;
  saveAdminRecord(a);
  return token;
}

export function clearSession() {
  const a = getAdminRecord();
  a.session = null;
  saveAdminRecord(a);
}

/** Проверяет токен сессии из cookie. */
export function isValidSession(token: string | undefined): boolean {
  if (!token) return false;
  const a = getAdminRecord();
  return !!a.session && a.session === token;
}

/** Смена пароля. Возвращает false, если текущий пароль неверный. */
export function changePassword(currentPassword: string, newPassword: string): boolean {
  const a = getAdminRecord();
  if (!verifyCredentials(a.username, currentPassword)) return false;
  const updated = makeAdmin(a.username, newPassword, false);
  updated.session = a.session; // сессию сохраняем
  saveAdminRecord(updated);
  return true;
}
