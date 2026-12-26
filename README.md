# Sellix Storefront Template

Template storefront untuk toko di [Sellix](https://sellix.id). Kode tampilannya milik penjual dan bebas diubah; produk, pesanan, pembayaran, dan pengiriman tetap diurus Sellix.

> **Masih tahap uji kelayakan, belum untuk toko sungguhan.** Datanya masih contoh, dan keranjang, checkout, serta sambungan ke Sellix belum ada.

## Menjalankan

Butuh Node.js 22.23.4 atau lebih baru.

```bash
npm ci
npm run dev       # server pengembangan
npm run periksa   # pemeriksaan tipe
npm run build
npm run preview   # hasil build di runtime Cloudflare Workers
npm run deploy    # butuh akun Cloudflare
```

## Deploy ke Cloudflare

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/akseloraid/sellix-storefront-template)

Tombol ini belum diuji.

## Susunan

| Tempat | Isi |
|---|---|
| `src/pages/` | Halaman |
| `src/components/`, `src/layouts/` | Potongan tampilan |
| `src/styles/global.css` | Warna dan huruf |
| `src/sellix/` | Pintu data toko. Jangan diubah |
| `astro.config.mjs`, `cloudflare.config.ts`, `.github/` | Proses build. Jangan diubah |
