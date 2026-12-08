export type Kategori = "Buket" | "Bunga Meja" | "Standing Flower";

export interface Product {
  id: string;
  slug: string;
  nama: string;
  kategori: Kategori;
  harga: number;
  deskripsi: string;
  foto: string;
  leadTime: string;
}

export const products: Product[] = [
  {
    id: "p-01",
    slug: "buket-mawar-merah",
    nama: "Buket Mawar Merah",
    kategori: "Buket",
    harga: 185000,
    deskripsi:
      "Buket mawar merah segar dengan wrapping krem dan pita satin. Cocok untuk hadiah ulang tahun dan anniversary.",
    foto: "/images/products/buket-mawar-merah.jpg",
    leadTime: "1–2 hari kerja",
  },
  {
    id: "p-02",
    slug: "buket-mix-pastel",
    nama: "Buket Mix Pastel",
    kategori: "Buket",
    harga: 165000,
    deskripsi:
      "Perpaduan mawar, carnation, dan baby breath bernuansa pastel. Rangkaian lembut untuk ucapan selamat.",
    foto: "/images/products/buket-mix-pastel.jpg",
    leadTime: "2–3 hari kerja",
  },
  {
    id: "p-03",
    slug: "vas-bunga-putih",
    nama: "Vas Bunga Putih",
    kategori: "Bunga Meja",
    harga: 95000,
    deskripsi:
      "Rangkaian bunga putih dalam vas keramik kecil. Pas untuk meja kerja, meja makan, atau kado rumah baru.",
    foto: "/images/products/vas-bunga-putih.jpg",
    leadTime: "1–2 hari kerja",
  },
  {
    id: "p-04",
    slug: "table-arrangement-daun",
    nama: "Table Arrangement Daun",
    kategori: "Bunga Meja",
    harga: 120000,
    deskripsi:
      "Arrangement meja dengan dominasi daun hijau dan aksen bunga krem. Memberi kesan segar dan natural.",
    foto: "/images/products/table-arrangement-daun.jpg",
    leadTime: "2–3 hari kerja",
  },
  {
    id: "p-05",
    slug: "standing-flower-putih",
    nama: "Standing Flower Putih",
    kategori: "Standing Flower",
    harga: 350000,
    deskripsi:
      "Standing flower putih dengan rangka besi dan bunga segar. Umum dipakai untuk ucapan duka dan acara formal.",
    foto: "/images/products/standing-flower-putih.jpg",
    leadTime: "3–4 hari kerja",
  },
  {
    id: "p-06",
    slug: "standing-flower-pastel",
    nama: "Standing Flower Pastel",
    kategori: "Standing Flower",
    harga: 375000,
    deskripsi:
      "Standing flower bernuansa pastel untuk ucapan selamat dan pembukaan usaha. Rangkaian besar dan menonjol.",
    foto: "/images/products/standing-flower-pastel.jpg",
    leadTime: "3–4 hari kerja",
  },
];

export const categories: Kategori[] = [
  "Buket",
  "Bunga Meja",
  "Standing Flower",
];
