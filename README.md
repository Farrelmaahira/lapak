# LAPAK

Aplikasi pencatatan penjualan dan penghitungan pajak untuk usaha makanan dan minuman. Dibuat dengan Next.js 16, React 19, TypeScript, Tailwind 4, Base UI, Zod, Better Auth, dan Prisma 7 (PostgreSQL).

- [Menjalankan proyek](#menjalankan-proyek)
- [Panduan front-end](#panduan-front-end)
- [Checklist sebelum selesai](#checklist-sebelum-selesai)

## Menjalankan proyek

```bash
npm install
cp .env.example .env   # lalu isi BETTER_AUTH_SECRET
docker run -d --name lapak-db -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=lapak -p 127.0.0.1:5432:5432 postgres:17-alpine
npx prisma migrate dev
npm run dev
```

Saat development, email verifikasi dan reset password ditulis ke folder `.mail/`. Di produksi, isi `RESEND_API_KEY` dan `MAIL_FROM`.

Prisma ditahan di v7 karena Better Auth belum mendukung v8.

| Perintah | Kegunaan |
| --- | --- |
| `npm run dev` | Server development |
| `npm run lint` | Aturan kode, termasuk satu fungsi per file |
| `npx tsc --noEmit` | Cek tipe |
| `npm test` | Tes Vitest |
| `npm run build` | Build produksi |

## Panduan front-end

Berlaku untuk siapa pun yang menulis UI di repo ini, termasuk agent AI. Kode lama yang belum sesuai dirapikan saat file itu disentuh.

### Aturan inti

1. **Satu file, satu fungsi.** Paling banyak 100 baris per file. Subkomponen dan fungsi pembantu punya file sendiri.
2. **Komponen untuk tampilan, hook untuk logika.** Komponen menerima props dan menampilkan hasilnya.
3. **Pakai yang sudah ada.** Cari di `src/components` sebelum membuat komponen baru.
4. **Props memakai `interface`** dengan nama `NamaKomponenProps`.
5. **Setiap data yang ditunggu punya skeleton** seukuran isi aslinya.
6. **Warna, sudut, dan bayangan dari token.** Jangan menulis kode warna di komponen.

ESLint menolak file di atas 100 baris dan file yang berisi lebih dari satu fungsi, termasuk arrow function di tingkat atas. Kode server boleh punya arrow function pembantu, dan `route.ts` dikecualikan. Aturan lainnya dijaga lewat review.

### Struktur folder

```text
src/
├─ app/                 Rute. Mengambil data dan menyusun halaman, tanpa logika
├─ components/
│  ├─ ui/               Elemen dasar: Button, Card, Skeleton, Table
│  ├─ atoms/            Bagian terkecil khas LAPAK: StatusBadge, Photo, Doodle
│  ├─ molecules/        Gabungan kecil: TextField, SectionCard, EmptyState
│  ├─ charts/           Grafik
│  ├─ organisms/        Header dan sidebar
│  └─ templates/        Kerangka halaman
├─ features/<fitur>/
│  ├─ components/       Komponen khusus fitur
│  ├─ hooks/            State, efek, dan aksi fitur
│  ├─ domain/           Hitungan murni, tanpa React
│  ├─ server/           Pengambilan dan penyimpanan data
│  ├─ schema.ts         Validasi Zod, dipakai browser dan server
│  └─ types.ts          Interface bersama dalam fitur
├─ hooks/               Hook lintas fitur
├─ lib/                 Fungsi umum tanpa UI
└─ styles/              Token dan utilitas CSS
```

Buat subfolder hanya kalau ada isinya. Komponen yang dipakai satu fitur tetap di fitur itu, dan pindah ke `components/` setelah dipakai fitur kedua.

### Penamaan

| Jenis | Nama file | Nama di kode |
| --- | --- | --- |
| Komponen | `product-list.tsx` | `ProductList` |
| Skeleton | `product-list-skeleton.tsx` | `ProductListSkeleton` |
| Hook | `use-submit.ts` | `useSubmit` |
| Fungsi | `summarize-sales.ts` | `summarizeSales` |
| Tes | `summarize-sales.test.ts` | |

Komponen, hook, dan fungsi memakai `export default`. Boolean diawali `is`, `has`, atau `can`. Props untuk kejadian diawali `on`.

### Komponen

```tsx
import SectionCard from "@/components/molecules/section-card";
import formatRupiah from "@/lib/format";

interface SalesTotalProps {
  title: string;
  amount: number;
}

export default function SalesTotal({ title, amount }: SalesTotalProps) {
  return (
    <SectionCard title={title}>
      <p className="text-3xl font-semibold tabular-nums">{formatRupiah(amount)}</p>
    </SectionCard>
  );
}
```

- Pakai `interface` untuk props dan bentuk objek. Pakai `type` hanya untuk yang tidak bisa ditulis sebagai interface, seperti union dan `z.infer`.
- Jangan pakai `any`.
- Biarkan komponen sebagai Server Component. Tambahkan `"use client"` hanya kalau butuh state, efek, atau event, dan taruh di komponen sekecil mungkin.
- Kalau komponen punya banyak props boolean, pecah atau terima `children`.

Yang sudah tersedia:

| Kebutuhan | Pakai |
| --- | --- |
| Kerangka halaman dashboard | `templates/page-template` |
| Kartu berjudul | `molecules/section-card` |
| Angka ringkasan | `molecules/stat-card` |
| Isian form | `molecules/text-field`, `amount-field`, `select-field`, `search-select-field`, `choice-field`, `check-field` |
| Tabel berhalaman | `molecules/paginated-table` |
| Skeleton | `molecules/table-skeleton`, `form-skeleton`, `field-skeleton` |
| Keadaan kosong di dashboard | `molecules/empty-state` |
| Pesan dengan ilustrasi | `molecules/illustrated-message`, adegannya dari `atoms/doodle` |
| Kabar hasil aksi | `molecules/show-action-toast`, sudah dipanggil `use-api-action` |
| Form bertahap | `features/wizard` |
| Ikon | `components/icons` |

### Logika di hook

Pindahkan ke hook kalau ada `useEffect`, pemanggilan API, atau beberapa state yang saling terkait. Satu `useState` untuk buka-tutup boleh tetap di komponen. Hitungan yang tidak butuh React masuk ke `domain/` atau `lib/` supaya mudah dites.

```ts
import { useState } from "react";
import lastMonths from "@/lib/last-months";
import type { DailySale } from "../types";

/** Rentang tanggal grafik penjualan, mulai dari beberapa bulan terakhir. */
export default function useSalesRange(days: DailySale[], months: number) {
  const limit = { from: days[0].date, to: days[days.length - 1].date };
  const [range, setRange] = useState(() => lastMonths(months, limit.to));
  return { range, limit, setRange };
}
```

| Hook | Kegunaan |
| --- | --- |
| `use-zod-form` | Validasi form dan galat per kolom |
| `use-submit` | Mengirim form, galat tampil di form |
| `use-api-action` | Menjalankan aksi. Hasilnya tampil sebagai toast berisi ilustrasi, judul, dan penjelasan |
| `use-is-mobile` | Logika yang berbeda di HP. Untuk tampilan, pakai breakpoint CSS |

Panggil API dari browser lewat `lib/api-client`, jangan `fetch` langsung. Validasi di browser hanya untuk kenyamanan, jadi server wajib memvalidasi ulang dengan skema yang sama.

### Skeleton dan keadaan lain

Judul halaman tampil langsung. Bagian yang menunggu data dibungkus `<Suspense>` masing-masing, supaya bagian yang cepat tidak menunggu yang lambat.

```tsx
import { Suspense } from "react";
import PageTemplate from "@/components/templates/page-template";
import ProductListSkeleton from "@/features/products/components/product-list-skeleton";
import ProductSection from "@/features/products/components/product-section";

export default function ProductsPage() {
  return (
    <PageTemplate page="products">
      <Suspense fallback={<ProductListSkeleton />}>
        <ProductSection />
      </Suspense>
    </PageTemplate>
  );
}
```

`ProductSection` adalah komponen server yang mengambil datanya sendiri. Skeletonnya memakai kartu dan judul yang sama dengan isi aslinya:

```tsx
import SectionCard from "@/components/molecules/section-card";
import TableSkeleton from "@/components/molecules/table-skeleton";
import Skeleton from "@/components/ui/skeleton/skeleton";

export default function ProductListSkeleton() {
  return (
    <div role="status" aria-label="Memuat dagangan" className="flex flex-col gap-6">
      <TableSkeleton rowClassName="h-[4.3rem]" hasPagination />
      <SectionCard title="Paling laku" description="5 dagangan dengan omzet terbesar">
        <Skeleton className="h-[368px] rounded-2xl" />
      </SectionCard>
    </div>
  );
}
```

- Samakan tinggi, lebar, dan sudut skeleton dengan isi aslinya supaya halaman tidak bergeser.
- Simpan skeleton di sebelah komponennya dan ubah keduanya bersamaan.
- `app/(dashboard)/loading.tsx` adalah cadangan untuk pindah halaman, bukan pengganti skeleton per bagian.
- Jangan pakai skeleton untuk tombol yang sedang mengirim. Nonaktifkan tombolnya dengan `isPending`.

Halaman yang datanya masih statis tidak perlu skeleton. Tambahkan saat datanya mulai diambil dari database.

Setiap tampilan data menangani empat keadaan: memuat, kosong, gagal, dan berisi. Keadaan gagal di dashboard ditangani `app/(dashboard)/error.tsx`.

### Desain

Arah visual landing dan halaman masuk ada di [DESIGN.md](DESIGN.md). Nilai token ada di `src/styles/theme-light.css` dan `src/styles/theme-dark.css`.

- Pakai kelas token seperti `bg-card`, `text-muted-foreground`, dan `bg-chart-1`.
- Kuning `chart-1` untuk PPh Final, biru `chart-2` untuk PBJT, hitam `primary` untuk aksi utama.
- Gabungkan kelas dengan `cn()`. Kalau gaya yang sama muncul lagi, jadikan varian komponen.
- Tulis gaya HP dulu, lalu tambah `md:` dan `lg:`. Halaman tidak boleh bergeser ke samping di lebar 320px.
- Dashboard harus terbaca di tema terang dan gelap. Landing dan halaman masuk selalu terang.

### Performa

Target Core Web Vitals di HP: **LCP di bawah 2,5 detik, INP di bawah 200 ms, CLS di bawah 0,1.**

- Ambil data di server. Hindari `useEffect` untuk data awal halaman.
- Ambil data yang tidak saling bergantung secara paralel dengan `Promise.all` atau `<Suspense>` terpisah.
- Pakai `next/image` dengan ukuran dan `sizes` yang benar. Prioritaskan hanya gambar utama di layar pertama.
- Muat komponen berat yang jarang dibuka dengan `next/dynamic`.
- Animasikan hanya `transform` dan `opacity`, dan hormati `prefers-reduced-motion`.
- Ukur dulu sebelum menambah `memo`, `useMemo`, atau `useCallback`.
- Jangan menambah dependensi untuk hal yang cukup ditulis beberapa baris.

Ukur di build produksi (`npm run build && npm start`), bukan di `npm run dev`.

### Aksesibilitas

Acuannya WCAG 2.1 AA.

- Pakai elemen yang sesuai: `<button>` untuk aksi, `<Link>` untuk pindah halaman.
- Semua fungsi bisa dipakai dengan keyboard dan fokusnya terlihat.
- Setiap isian punya label, dan galatnya terhubung ke isian itu. Komponen field di `molecules/` sudah mengurus ini.
- Tombol yang hanya berisi ikon wajib punya `aria-label`. Ikon hiasan diberi `aria-hidden`.
- Jangan menyampaikan arti hanya lewat warna.

### Tes

Hitungan, skema, dan percabangan di `domain/` atau `lib/` wajib punya tes di sebelah filenya. Alur penting seperti daftar, masuk, dan persetujuan pajak dicoba langsung di browser, di ukuran HP dan desktop.

## Checklist sebelum selesai

- [ ] `npm run lint`, `npx tsc --noEmit`, dan `npm test` lolos
- [ ] Satu fungsi per file, dan props memakai `interface`
- [ ] Logika ada di hook atau `domain/`, bukan di komponen
- [ ] Tidak ada komponen baru yang menduplikasi `src/components`
- [ ] Keadaan memuat, kosong, gagal, dan berisi sudah ditangani
- [ ] Skeleton seukuran isi aslinya
- [ ] Sudah dilihat di lebar 320px dan desktop, serta tema gelap untuk dashboard
- [ ] Bisa dipakai dengan keyboard, dan konsol bersih dari galat

---

Panduan front-end diadaptasi dari agent "Frontend Developer" milik Agency Agents.
