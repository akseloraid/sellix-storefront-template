/**
 * Satu-satunya pintu data toko.
 *
 * Isinya masih DATA CONTOH: API storefront Sellix belum tersedia. Saat API itu
 * ada, hanya berkas ini yang berubah; halaman tetap memanggil fungsi yang sama.
 * Karena itu semuanya sudah async dan halaman tidak boleh mengimpor data lain.
 */

export interface Produk {
  id: string;
  slug: string;
  nama: string;
  harga: number;
  stok: number;
  deskripsi: string;
  warna: string;
}

export interface Toko {
  nama: string;
  tagline: string;
}

const JENIS = ["Kaos", "Hoodie", "Topi", "Tote Bag", "Mug"];
const WARNA: [string, string][] = [
  ["Hitam", "#1f2937"],
  ["Krem", "#d6c7a9"],
  ["Terakota", "#c2653f"],
  ["Hijau", "#3f6b52"],
  ["Biru", "#3b5b92"],
];

const PRODUK: Produk[] = Array.from({ length: 50 }, (_, i) => {
  const jenis = JENIS[i % JENIS.length]!;
  const [namaWarna, warna] = WARNA[Math.floor(i / JENIS.length) % WARNA.length]!;
  const seri = Math.floor(i / 25) + 1;
  return {
    id: `contoh-${i + 1}`,
    slug: `${jenis} ${namaWarna} ${seri}`.toLowerCase().replace(/\s+/g, "-"),
    nama: `${jenis} ${namaWarna} Seri ${seri}`,
    harga: 45_000 + (i % 10) * 15_000,
    stok: i % 9 === 0 ? 0 : 5 + i,
    deskripsi: "Produk contoh untuk menguji template. Isi sebenarnya datang dari dashboard Sellix.",
    warna,
  };
});

export async function ambilToko(): Promise<Toko> {
  return { nama: "Toko Contoh", tagline: "Pakaian dan perlengkapan harian" };
}

export async function ambilProduk(batas = 50): Promise<Produk[]> {
  return PRODUK.slice(0, batas);
}

export async function ambilProdukSlug(slug: string): Promise<Produk | null> {
  return PRODUK.find((p) => p.slug === slug) ?? null;
}

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export const formatRupiah = (n: number) => rupiah.format(n);
