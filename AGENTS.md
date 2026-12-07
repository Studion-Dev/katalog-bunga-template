# AGENTS.md

## Tentang proyek
Katalog online statis untuk toko florist. Pelanggan melihat produk, memilih, lalu mengirim pesanan ke WhatsApp owner. Tidak ada login, tidak ada database, tidak ada dashboard owner. Produk dikelola developer lewat file data.

## Stack
- Astro (static output), TypeScript
- Tailwind CSS v4 lewat `@tailwindcss/vite`, dipasang di `astro.config.mjs`
- pnpm
- Entry CSS di `src/styles/global.css` dengan `@import "tailwindcss";`
- Gunakan utility class Tailwind. Jangan pasang UI library (shadcn, DaisyUI, dsb.) dan jangan pakai `@apply` berlebihan.
- Tidak ada dependensi tambahan selain yang tertulis di PLAN.md kecuali disetujui lebih dulu.

## Perintah
- `pnpm install`
- `pnpm dev`
- `pnpm build` harus lolos tanpa error sebelum tugas dianggap selesai.

## Aturan wajib
1. Semua halaman statis. Jangan pakai SSR, API route, atau adapter server.
2. Jangan pakai sessionStorage, cookie, fetch ke layanan eksternal, atau analytics. `localStorage` hanya boleh untuk data keranjang (`bungabunga.cart.v1`), bukan untuk data lain.
3. Data produk hanya di `src/data/products.ts`. Data toko dan nomor WA hanya di `src/data/config.ts`. Jangan hardcode nomor atau nama toko di komponen.
4. Teks UI dalam Bahasa Indonesia. Nama variabel dan kode dalam Bahasa Inggris.
5. Mobile first. Tampilan harus rapi mulai dari lebar 360px. Gunakan breakpoint Tailwind (`sm:`, `md:`) untuk layar lebih besar.
6. Jangan menambah fitur di luar `PLAN.md`. Kalau ada ide tambahan, tulis sebagai catatan di akhir, jangan dikerjakan.
7. Harga dan ongkir tidak boleh dihitung otomatis, kecuali subtotal produk di preview struk pesanan dan pesan WhatsApp. Ongkir selalu tertulis "belum termasuk, dikonfirmasi owner".
8. Setiap link produk di pesan WhatsApp harus memakai `siteUrl` dari config, format `{siteUrl}/produk/{slug}`.

## Gaya visual struk
- Kartu produk dan preview pesan dibuat menyerupai struk: latar putih atau krem, font monospace untuk detail, garis putus-putus sebagai pemisah, dan tepi bawah bergerigi jika mudah dibuat dengan CSS.
- Warna utama dan font didefinisikan sebagai variabel di `global.css` melalui `@theme`, bukan hardcode di setiap komponen.

## Di luar scope MVP
Login, dashboard, CRUD produk, multi-toko, database, pilihan pembayaran, perhitungan ongkir, upload gambar dari browser, notifikasi, tracking iklan.

## Format pesan WhatsApp
Dibangun di `src/lib/wa.ts`. Untuk pesanan satu produk, urutan baris: judul dengan kode pesanan, nama produk, link produk, harga produk, ongkir (jika kirim), data penerima, metode, alamat (jika kirim), tanggal kirim, catatan kartu.

Untuk pesanan dari keranjang, setiap item ditulis berurutan: nama produk dan jumlah, link produk, harga satuan. Setelah semua item: subtotal produk, ongkir (jika kirim), data penerima, metode, alamat (jika kirim), tanggal kirim, catatan kartu. Subtotal hanya untuk produk, belum termasuk ongkir. Jangan ubah urutan tanpa persetujuan.

## Selesai berarti
- `pnpm build` lolos
- Semua item di `PLAN.md` yang dikerjakan sudah dicentang
- Ringkasan singkat berisi file yang diubah dan hal yang perlu dicek manual