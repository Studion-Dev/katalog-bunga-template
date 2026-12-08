export interface SocialLinks {
  instagram: string;
  tiktok: string;
  facebook: string;
}

export interface SiteConfig {
  namaToko: string;
  tagline: string;
  deskripsi: string;
  bannerImage: string;
  siteUrl: string;
  websiteUrl: string;
  waNumber: string;
  ongkirNote: string;
  wilayah: string;
  alamat: string;
  jamBuka: string;
  gmapsUrl: string;
  social: SocialLinks;
  prefixKodePesanan: string;
}

export const config: SiteConfig = {
  namaToko: "Bunga Bunga",
  tagline: "Buket segar untuk momen istimewa",
  deskripsi:
    "Bunga Bunga merangkai buket dan dekorasi bunga segar untuk hadiah, ucapan, dan acara kecil. Pesanan bisa diambil di toko atau dikirim kurir di area Jabodetabek.",
  bannerImage: "/images/banner-toko.jpg",
  siteUrl: "https://example.com",
  websiteUrl: "https://bungabunga.example.com",
  waNumber: "628000000000",
  ongkirNote: "Belum termasuk, dikonfirmasi owner",
  wilayah: "Jabodetabek",
  alamat: "Jakarta Selatan, Jabodetabek",
  jamBuka: "Senin–Sabtu, 08.00–18.00 WIB",
  gmapsUrl: "https://maps.google.com/?q=Jakarta+Selatan",
  social: {
    instagram: "https://instagram.com/bungabunga",
    tiktok: "https://tiktok.com/@bungabunga",
    facebook: "https://facebook.com/bungabunga",
  },
  prefixKodePesanan: "BB",
};
