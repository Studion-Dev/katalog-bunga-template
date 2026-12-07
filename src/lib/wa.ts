import { config } from "../data/config";
import type { Product } from "../data/products";
import { formatRupiah } from "./format";

export type OrderMethod = "pickup" | "delivery";

export interface OrderData {
  product: Product;
  name: string;
  phone: string;
  method: OrderMethod;
  address: string;
  date: string;
  note: string;
  code: string;
}

export interface CartOrderData {
  items: { product: Product; quantity: number }[];
  name: string;
  phone: string;
  method: OrderMethod;
  address: string;
  date: string;
  note: string;
  code: string;
}

export function getCartSubtotal(
  items: { product: Product; quantity: number }[],
): number {
  return items.reduce(
    (total, item) => total + item.product.harga * item.quantity,
    0,
  );
}

export function createOrderCode(): string {
  const number = Math.floor(1000 + Math.random() * 9000);
  return `#${config.prefixKodePesanan}-${number}`;
}

export function formatOrderDate(value: string): string {
  if (!value) return "-";

  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "-";

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function buildOrderMessage(data: OrderData): string {
  const productUrl = new URL(
    `/produk/${data.product.slug}`,
    config.siteUrl,
  ).href;
  const methodLabel =
    data.method === "delivery" ? "Dikirim kurir" : "Ambil di toko";

  const lines = [
    `Pesanan ${data.code} — ${config.namaToko}`,
    `Produk: ${data.product.nama}`,
    `Link: ${productUrl}`,
    `Harga: ${formatRupiah(data.product.harga)}`,
  ];

  if (data.method === "delivery") {
    lines.push(`Ongkir: ${config.ongkirNote}`);
  }

  lines.push(`Penerima: ${data.name} (${data.phone})`, `Metode: ${methodLabel}`);

  if (data.method === "delivery") {
    lines.push(`Alamat: ${data.address}`);
  }

  lines.push(
    `Tanggal ${data.method === "delivery" ? "kirim" : "ambil"}: ${formatOrderDate(data.date)}`,
    `Catatan kartu: ${data.note || "-"}`,
  );

  return lines.join("\n");
}

export function buildCartOrderMessage(data: CartOrderData): string {
  const methodLabel =
    data.method === "delivery" ? "Dikirim kurir" : "Ambil di toko";
  const lines = [`Pesanan ${data.code} — ${config.namaToko}`, "Produk:"];

  for (const item of data.items) {
    const productUrl = new URL(
      `/produk/${item.product.slug}`,
      config.siteUrl,
    ).href;
    lines.push(
      `- ${item.product.nama} x${item.quantity}`,
      `  Link: ${productUrl}`,
      `  Harga: ${formatRupiah(item.product.harga)}`,
    );
  }

  lines.push(`Subtotal: ${formatRupiah(getCartSubtotal(data.items))}`);

  if (data.method === "delivery") {
    lines.push(`Ongkir: ${config.ongkirNote}`);
  }

  lines.push(`Penerima: ${data.name} (${data.phone})`, `Metode: ${methodLabel}`);

  if (data.method === "delivery") {
    lines.push(`Alamat: ${data.address}`);
  }

  lines.push(
    `Tanggal ${data.method === "delivery" ? "kirim" : "ambil"}: ${formatOrderDate(data.date)}`,
    `Catatan kartu: ${data.note || "-"}`,
  );

  return lines.join("\n");
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${config.waNumber}?text=${encodeURIComponent(message)}`;
}
