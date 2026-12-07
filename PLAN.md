# PLAN.md

Kerjakan per fase. Setelah selesai satu fase, berhenti dan tunggu review sebelum lanjut.

## Fase 1: Scaffold
- [x] Buat proyek Astro minimal dengan TypeScript (`pnpm create astro`, template minimal)
- [x] Pasang Tailwind v4: `pnpm add tailwindcss @tailwindcss/vite`
- [x] Daftarkan plugin di `astro.config.mjs`: `vite: { plugins: [tailwindcss()] }`
- [x] Buat `src/styles/global.css` berisi `@import "tailwindcss";` dan `@theme` untuk variabel warna (krem, hijau daun, merah muda) dan font (sans untuk judul, monospace untuk struk)
- [x] Buat struktur folder sesuai AGENTS.md
- [x] Buat `Layout.astro` dengan meta dasar dan import `global.css`

## Fase 2: Data dan config
- [x] `config.ts` berisi: namaToko, tagline, siteUrl, waNumber (format 62...), ongkirNote, social (instagram, tiktok, facebook; boleh kosong), prefixKodePesanan
- [x] `products.ts` berisi tipe `Product` (id, slug, nama, kategori, harga, deskripsi, foto, tersedia) dan 6 produk dummy dengan 3 kategori
- [x] `format.ts` berisi `formatRupiah` (locale id-ID)

## Fase 3: Halaman katalog (index.astro)
- [x] Header dengan nama toko, tagline, dan tombol "Pesan via WhatsApp" (link wa.me tanpa teks)
- [x] Tab filter: "Semua" dan tiap kategori. Filter dilakukan di client dengan `data-kategori`, tanpa reload
- [x] Grid `ProductCard` berbentuk struk: header toko, nama produk, harga "mulai dari", tombol "Lihat detail"
- [x] Teks kecil di bawah grid: "Harga dapat berubah sesuai ukuran. Ongkir kirim belum termasuk."
- [x] `SocialLinks` di footer. Tampilkan hanya yang diisi di config

## Fase 4: Detail produk (produk/[slug].astro)
- [ ] `getStaticPaths` dari data produk
- [ ] Foto, nama, kategori, harga, deskripsi, status tersedia
- [ ] Komponen `Receipt` versi detail
- [ ] Tombol "Pesan produk ini" menuju `/pesan/{slug}` dan tombol "Kembali ke katalog"
- [ ] Meta `og:title`, `og:description`, `og:image` supaya link terlihat rapi saat dibagikan

## Fase 5: Form pesan (pesan/[slug].astro)
- [ ] Field: nama penerima, no. HP, metode (Ambil di toko / Dikirim kurir), alamat (muncul hanya jika Dikirim kurir), tanggal kirim, catatan kartu
- [ ] Validasi di client: nama, no. HP (angka, minimal 9 digit), dan alamat jika kirim wajib diisi
- [ ] `wa.ts` membuat teks pesan sesuai urutan di AGENTS.md dengan kode pesanan acak, misalnya `#BB-4821`
- [ ] Preview `Receipt` yang berubah sesuai isian form
- [ ] Tombol "Kirim via WhatsApp" (wa.me dengan teks ter-encode) dan tombol "Salin pesan"
- [ ] Jika produk tidak tersedia, tombol kirim diganti teks "Stok habis, tanya ketersediaan"

## Fase 6: Polish dan cek
- [ ] Cek tampilan di 360px, 390px, dan desktop
- [ ] Pastikan semua link produk di pesan memakai `siteUrl`
- [ ] Cek tidak ada localStorage, fetch eksternal, atau analytics
- [ ] `pnpm build` lolos
- [ ] Tulis ringkasan hasil dan daftar hal yang perlu dicek manual oleh developer

## Catatan untuk nanti (jangan dikerjakan sekarang)
- Upload foto produk dengan optimasi gambar
- Halaman "Tentang kami"
- Tracking performa iklan