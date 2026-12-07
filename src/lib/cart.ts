import { products } from "../data/products";
import type { Product } from "../data/products";

export interface CartItem {
  slug: string;
  quantity: number;
}

export interface CartLine {
  product: Product;
  quantity: number;
}

export const CART_STORAGE_KEY = "bungabunga.cart.v1";
export const CART_EVENT = "cart:updated";
export const MAX_CART_QUANTITY = 99;

function getStorage(): Storage | null {
  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    return null;
  }
}

function normalize(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return [];

  const quantities = new Map<string, number>();

  for (const entry of value) {
    if (!entry || typeof entry !== "object") continue;

    const record = entry as Record<string, unknown>;
    const slug = typeof record.slug === "string" ? record.slug : "";
    const quantity = Number(record.quantity);

    if (!slug || !Number.isFinite(quantity)) continue;
    if (!products.some((product) => product.slug === slug)) continue;

    const safeQuantity = Math.min(
      MAX_CART_QUANTITY,
      Math.max(1, Math.trunc(quantity)),
    );
    quantities.set(
      slug,
      Math.min(
        MAX_CART_QUANTITY,
        (quantities.get(slug) ?? 0) + safeQuantity,
      ),
    );
  }

  return Array.from(quantities, ([slug, quantity]) => ({ slug, quantity }));
}

function persist(items: CartItem[]): CartItem[] {
  const normalized = normalize(items);
  const storage = getStorage();

  if (storage) {
    try {
      storage.setItem(CART_STORAGE_KEY, JSON.stringify(normalized));
    } catch {
      // Penyimpanan penuh atau diblokir: keranjang tetap jalan di memori.
    }
  }

  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(CART_EVENT));
  }

  return normalized;
}

export function getCart(): CartItem[] {
  const storage = getStorage();
  if (!storage) return [];

  try {
    const raw = storage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    return normalize(JSON.parse(raw));
  } catch {
    return [];
  }
}

export function saveCart(items: CartItem[]): CartItem[] {
  return persist(items);
}

export function addItem(slug: string, quantity = 1): CartItem[] {
  const safeQuantity = Math.min(
    MAX_CART_QUANTITY,
    Math.max(1, Math.trunc(quantity)),
  );
  const items = getCart();
  const existing = items.find((item) => item.slug === slug);

  if (existing) {
    existing.quantity = Math.min(
      MAX_CART_QUANTITY,
      existing.quantity + safeQuantity,
    );
  } else {
    items.push({ slug, quantity: safeQuantity });
  }

  return persist(items);
}

export function setQuantity(slug: string, quantity: number): CartItem[] {
  const safeQuantity = Math.min(
    MAX_CART_QUANTITY,
    Math.max(1, Math.trunc(quantity)),
  );
  const items = getCart();
  const existing = items.find((item) => item.slug === slug);

  if (existing) {
    existing.quantity = safeQuantity;
  } else {
    items.push({ slug, quantity: safeQuantity });
  }

  return persist(items);
}

export function removeItem(slug: string): CartItem[] {
  return persist(getCart().filter((item) => item.slug !== slug));
}

export function clearCart(): CartItem[] {
  return persist([]);
}

export function getCartCount(): number {
  return getCart().reduce((total, item) => total + item.quantity, 0);
}

export function getCartLines(): CartLine[] {
  const lines: CartLine[] = [];

  for (const item of getCart()) {
    const product = products.find((entry) => entry.slug === item.slug);
    if (product) lines.push({ product, quantity: item.quantity });
  }

  return lines;
}

export function getSubtotal(lines: CartLine[]): number {
  return lines.reduce(
    (total, line) => total + line.product.harga * line.quantity,
    0,
  );
}
