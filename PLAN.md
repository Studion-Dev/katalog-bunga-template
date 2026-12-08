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
- [x] `config.ts` berisi: namaToko, tagline, siteUrl, websiteUrl, waNumber (format 62...), ongkirNote, social (instagram, tiktok, facebook; boleh kosong), prefixKodePesanan
- [x] `products.ts` berisi tipe `Product` (id, slug, nama, kategori, harga, deskripsi, foto, leadTime) dan 6 produk dummy dengan 3 kategori. Semua produk pre-order, tanpa status stok.
- [x] `format.ts` berisi `formatRupiah` (locale id-ID)

## Fase 3: Halaman katalog (index.astro)
- [x] Header kartu toko: logo, nama, tagline, 3 label, dan panel info toko lipat (termasuk WA)
- [x] Tab filter: "Semua" dan tiap kategori. Filter dilakukan di client dengan `data-kategori`, tanpa reload
- [x] Grid `ProductCard`: gambar, nama produk, harga "mulai dari", tombol "Pesan"; kartu bisa diklik ke detail
- [x] Langsung footer setelah grid, tanpa teks tambahan
- [x] `SocialLinks` di footer. Tampilkan hanya yang diisi di config

## Fase 4: Detail produk (produk/[slug].astro)
- [x] `getStaticPaths` dari data produk
- [x] Foto, nama, kategori, harga, deskripsi, status pre-order + estimasi pengerjaan
- [x] Komponen `Receipt` versi detail
- [x] Tombol "Pesan produk" menuju `/pesan/{slug}`, "Tanya produk" ke WA, dan tombol kembali di top bar fixed
- [x] Meta `og:title`, `og:description`, `og:image` supaya link terlihat rapi saat dibagikan

## Fase 5: Form pesan (pesan/[slug].astro)
- [x] Field: nama penerima, no. HP, metode (Ambil di toko / Dikirim kurir), alamat (muncul hanya jika Dikirim kurir), tanggal kirim, catatan kartu
- [x] Validasi di client: nama, no. HP (angka, minimal 9 digit), dan alamat jika kirim wajib diisi
- [x] `wa.ts` membuat teks pesan sesuai urutan di AGENTS.md dengan kode pesanan acak, misalnya `#BB-4821`
- [x] Preview `Receipt` yang berubah sesuai isian form
- [x] Tombol "Buat pesanan" membuka preview struk dalam modal, lalu "Kirim ke WhatsApp" (wa.me dengan teks ter-encode)
- [x] Semua produk memakai pre-order dengan estimasi pengerjaan; tidak ada status stok

## Fase 6: Polish dan cek
- [x] Cek tampilan di 360px, 390px, dan desktop
- [x] Pastikan semua link produk di pesan memakai `siteUrl`
- [x] Cek tidak ada localStorage, fetch eksternal, atau analytics
- [x] `pnpm build` lolos
- [x] Tulis ringkasan hasil dan daftar hal yang perlu dicek manual oleh developer

## Fase 7: Keranjang belanja
- [x] `cart.ts` + localStorage khusus cart
- [x] Cart button, badge, dan cart sheet (qty + hapus)
- [x] Tambah 1 pcs dari detail; cart icon di top bar
- [x] Checkout `/pesan` multi-item
- [x] Preview struk multi-item + subtotal
- [x] Pesan WA multi-item dengan link per produk
- [x] Update scope & aturan AGENTS

## Fase 8: Redesign modern minimalis
- [x] Banner landscape Unsplash disimpan lokal + `bannerImage` di config
- [x] Token warna/font/radius modern minimal
- [x] Header banner compact + info toko terang
- [x] Katalog modern: filter underline, kartu minimal, tanpa badge 800×600
- [x] Detail, cart, checkout, form, modal, footer minimal
- [x] Hapus gaya struk dekoratif; sisakan struk minimal di preview
- [x] Cek 360/390/desktop + build

## Fase 9: Redesign halaman depan (brief)
- [x] Header sheet full width + banner, cart di kanan atas, label pills
- [x] Info Toko 3 segmen: deskripsi, carousel Website/Buka/Lokasi, social row
- [x] Katalog Produk: filter pill + kartu full image overlay
- [x] Footer tanpa media sosial
- [x] Bottom CTA hanya Pesan + WA
- [x] Aset banner & produk dari Unsplash disimpan lokal
- [x] Cek 360/390/desktop + build

Sumber aset Unsplash (disimpan lokal, bukan hotlink):
- Banner toko: `photo-1487070183336-b863922373d4`
- Buket Mawar Merah: `G4n3JPUNQgg`
- Buket Mix Pastel: `E9lp-yVb17A`
- Vas Bunga Putih: `EZyux5cpTF0`
- Table Arrangement Daun: `photo-1497250681960-ef046c08a56e`
- Standing Flower Putih: `aRQrz0fclB8`
- Standing Flower Pastel: `zZ4hsQfse7o`

## Fase 10: Revisi header & CTA halaman depan
- [x] Banner edge bersih, tanpa gradient fade ke background
- [x] Label pill dipindah ke background polos bawah banner
- [x] Info toko + icon di kiri cart, dibuka sebagai sheet
- [x] CTA bawah tanpa wrapper: Pesan pill cream + WA bulat hijau
- [x] Overlay gelap transparan di belakang CTA
- [x] Jarak label ke judul Katalog Produk

## Fase 11: Info sosial & detail produk
- [x] Maps dihapus dari social row; link Maps pindah ke card Lokasi
- [x] Ikon sosial jadi bulat dengan brand tint lembut
- [x] Detail: 2 kolom desktop, gambar 4:5 sticky, tanpa wrapper
- [x] Sticky CTA mobile: Tambah keranjang + Pesan
- [x] Produk lain grid 3 kolom, footer detail tanpa sosial

## Fase 12: Redesain form & preview pesanan
- [x] CTA detail: overlay gelap, tanpa wrapper, komposisi 1:1
- [x] Form single & multi: 2 kolom desktop + ringkasan sticky
- [x] Tanpa card wrapper, section + divider
- [x] Sticky CTA mobile `Buat pesanan`
- [x] Preview pesanan tanpa card wrapper, gaya minimal
- [x] Footer form tanpa sosial

## Catatan untuk nanti (jangan dikerjakan sekarang)
- Ganti foto produk Unsplash dengan foto asli toko + optimasi gambar
- Halaman "Tentang kami"
- Tracking performa iklan

## Rencana landing page branding toko (belum dikerjakan)
- Paket gratis web landing page untuk branding toko.
- Struktur halaman: hero branding, cerita/tentang toko, galeri produk, dan CTA WhatsApp.
- Siapkan domain/subdomain dan hosting.
- Tautkan website di panel info toko (slot link sudah disiapkan dengan URL dummy).
- Tambahkan preview/thumbnail website di info toko setelah landing page jadi.