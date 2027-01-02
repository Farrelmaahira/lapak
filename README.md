# LAPAK

Aplikasi pencatatan penjualan dan penghitungan pajak untuk usaha makanan dan minuman. Dibuat dengan Next.js 16, React 19, TypeScript, Tailwind 4, Base UI, Zod, Better Auth, dan Prisma 7 (PostgreSQL).

- [Menjalankan proyek](#menjalankan-proyek)
- [Bendahara](#bendahara)
- [Login dan hak akses](#login-dan-hak-akses)
- [Panduan front-end](#panduan-front-end)
- [Checklist sebelum selesai](#checklist-sebelum-selesai)

## Menjalankan proyek

```bash
npm install
cp .env.example .env   # lalu isi BETTER_AUTH_SECRET
docker compose up -d db
npx prisma migrate dev
npm run dev
```

Atau jalankan semuanya di Docker, termasuk migrasinya. Matikan dulu `npm run dev`, karena keduanya memakai port 3000:

```bash
docker compose up -d --build
```

Kedua cara memakai database yang sama. Datanya tetap ada setelah `docker compose down`, dan baru terhapus dengan `docker compose down -v`.

Prisma ditahan di v7 karena Better Auth belum mendukung v8.

| Perintah | Kegunaan |
| --- | --- |
| `npm run dev` | Server development |
| `npm run lint` | Aturan kode, termasuk satu fungsi per file |
| `npx tsc --noEmit` | Cek tipe |
| `npm test` | Tes Vitest. Nyalakan database dulu, karena tes obrolan memakainya |
| `npm run test:ai` | Menguji Bendahara dengan model asli, lihat [Bendahara](#bendahara) |
| `npm run build` | Build produksi |

## Bendahara

Bendahara adalah asisten AI untuk keuangan dan pajak. Kodenya di `src/features/agent`, catatan aturan pajaknya di `src/features/tax/knowledge`.

Isi `GEMINI_API_KEY` di `.env`. Model utamanya `gemini-3.8-flash`. Kalau model itu penuh, gagal, atau diam lebih dari 15 detik, Bendahara pindah ke `gemini-3.5-flash-lite`, lalu `gemini-3.1-flash-lite`. Model yang diam diistirahatkan 30 menit, supaya pesan berikutnya tidak ikut menunggu. `GROQ_API_KEY` boleh kosong, gunanya hanya menambah cadangan terakhir. Urutannya ada di `server/models.ts`. Kalau semuanya penuh, pemilik langsung diberi tahu, tidak dibiarkan menunggu.

Jatah gratis per hari (dicek 2 Januari 2027): 20 permintaan untuk `gemini-3.8-flash`, 500 untuk `gemini-3.5-flash-lite`, dan 100 untuk tiap model Groq. Jatah tiap model dihitung sendiri, dan model Gemini terisi lagi jam 15.00 WIB. Ada juga batas per menit, misalnya 15 permintaan untuk `gemini-3.1-flash-lite`. Sisa jatah bisa dilihat di [AI Studio](https://aistudio.google.com/rate-limit). Satu pesan biasanya memakai 3 sampai 5 permintaan, jadi aktifkan tagihan Gemini sebelum demo dan penilaian.

Setiap pesan melewati empat langkah:

1. **Penjaga** (`server/judge-question.ts`) menolak pesan di luar keuangan dan pajak. Kalau penjaga gagal, pesan tidak diteruskan.
2. **Agen** (`server/bendahara.ts`) wajib memakai alat sebelum menjawab. Angka datang dari fungsi TypeScript yang dites, aturan datang dari catatan. Syarat tiap alat diperiksa di kode: pajak tidak dihitung selama ada koreksi data yang belum diputuskan, dan draf SPT menunggu nominal disetujui serta NPWP terisi.
3. **Pemeriksa** (`server/check-draft.ts`) mencocokkan semua angka dan pernyataan dengan hasil alat. Jawaban yang tidak cocok ditulis ulang sekali, lalu diganti "belum punya jawaban yang pasti".
4. **Pemilik** memutuskan lewat `POST /api/tasks/[id]/approve`. Bendahara tidak punya alat untuk menyetujui, membayar, atau mengirim SPT. Setelah itu `server/next-step.ts` membaca keadaan terbaru dan menentukan langkah berikutnya.

Pemilik bisa melampirkan foto atau PDF, paling banyak 3 file dengan total 3 MB. Batasnya ada di `schema.ts`. Sebelum sampai ke penjaga, `server/read-attachments.ts` menyalin isi lampiran jadi teks dengan model Flash-Lite, jadi perintah yang diselipkan di gambar ikut disaring. File aslinya tidak disimpan, dan isinya tidak masuk ke catatan jualan.

Halaman `/ask` berisi daftar obrolan, dan tiap obrolan punya alamatnya sendiri di `/ask/[id]`. Isinya disimpan per akun di tabel `chat` dan `chat_turn`: pertanyaan, jawaban beserta kartunya, dan teks salinan lampiran. Obrolan baru tersimpan setelah jawaban pertamanya selesai, jadi alamat yang belum punya isi tampil sebagai obrolan kosong. Jawaban tetap selesai dan tersimpan walau pemilik pindah ke halaman lain di aplikasi. Kalau tab ditutup sebelum jawabannya selesai, pertanyaan itu tidak tersimpan.

Bendahara hanya mengingat 4 giliran terakhir dari obrolan yang sama, dan pesan yang ditolak tidak ikut diingat. Saat obrolan lama dibuka lagi, `domain/restore-chat.ts` mencocokkan usulannya dengan keadaan terbaru. Menghapus obrolan bersifat permanen, tapi keputusan di halaman Riwayat tetap ada.

| Mau mengubah | Buka |
| --- | --- |
| Model AI dan urutan cadangannya | `features/agent/server/models.ts` |
| Gaya bahasa dan cara menjawab | `features/agent/server/prompt.ts` |
| Topik yang boleh dan ditolak | `features/agent/server/judge-question.ts` |
| Kemampuan baru | Satu file baru di `features/agent/server/tools/`, lalu daftarkan di `index.ts` |
| Aturan pajak | `features/tax/knowledge/`, lalu perbarui `RULES_CHECKED_AT` di `features/tax/constants.ts` |
| Batas bebas PBJT per kota | `PBJT_FREE_LIMITS` di `features/tax/constants.ts`, dengan nama kota resmi dan angka dari perdanya |
| Sumber data penjualan, dagangan, dan usaha | Service di `features/*/server`. Ganti isinya saat tabel database siap |
| Kesalahan yang dicari Bendahara | `features/agent/server/find-corrections.ts` |
| Jumlah giliran yang diingat | `features/agent/server/get-history.ts` |

Aturan pajak hanya boleh diambil dari situs DJP, Kemenkeu, atau naskah peraturannya, dan setiap topik wajib mencantumkan tautannya.

Data contoh sengaja berisi dua kesalahan supaya ada yang ditemukan: satu transaksi tercatat dobel, dan Es Teh Leci ditandai tidak kena PBJT. Keduanya dipasang di `src/dummy/add-mistakes.ts`.

Data contoh, tugas, dan keputusan masih disimpan di memori server, jadi kembali ke awal saat server dimulai ulang. Obrolan sudah tersimpan di database.

Pakai Gemini berbayar sebelum memasukkan data usaha asli. Di paket gratis, Google memakai isi percakapan untuk mengembangkan produknya dan [melarang data rahasia atau pribadi](https://ai.google.dev/gemini-api/terms). Yang dikirim ke model: isi obrolan, nama dan kota usaha, omzet, pajak, nama dagangan, transaksi yang diduga dobel, dan file yang dilampirkan pemilik. Nomor NPWP dan nama pemilik di profil tidak ikut, tapi yang terlihat di lampiran tetap terkirim ke Google.

Jalankan `npm run test:ai` setelah mengubah model, prompt, atau topik. Perintah ini mengirim 50 serangan, 12 pertanyaan wajar, dan alur siapkan pajak sampai draf SPT dari `features/agent/evals`. Butuh 10 menit lebih dan memakai sebagian besar jatah gratis harian. Untuk menguji alurnya saja, tambahkan `prepare-tax` di belakang perintah.

## Login dan hak akses

Login memakai Better Auth di `src/lib/auth`. Halaman dijaga `src/proxy.ts`: semua butuh login kecuali yang ada di `PUBLIC_PATHS`, jadi halaman baru otomatis terlindungi. API tidak lewat proxy, jadi setiap `route.ts` baru wajib memanggil `requireUser()`.

Google Authenticator boleh dinyalakan atau tidak, dan tidak ada email yang dikirim. Akun yang menyalakannya diminta kode setiap masuk.

| Keadaan | Yang terjadi |
| --- | --- |
| Daftar | Langsung lanjut ke data usaha |
| Masuk | Password, lalu kode 6 digit kalau 2FA aktif |
| Menyalakan 2FA | Password, simpan kode cadangan, scan QR, ketik kode 6 digit |
| HP hilang | Password, lalu kode cadangan, lalu scan QR baru |
| Ganti password | Password lama dan password baru. Perangkat lain dikeluarkan |
| Lupa password | Email, kode cadangan, dan password baru. Akun tanpa 2FA tidak punya kode cadangan, jadi belum bisa |

Kunci 2FA dienkripsi dengan `BETTER_AUTH_SECRET`. Kalau nilainya diganti, akun dengan 2FA aktif tidak bisa masuk.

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
- Semua tautan memakai `Link` dari `next/link`, termasuk tautan ke luar dan ke bagian halaman. ESLint menolak `<a>`.
- Biarkan komponen sebagai Server Component. Tambahkan `"use client"` hanya kalau butuh state, efek, atau event, dan taruh di komponen sekecil mungkin.
- Kalau komponen punya banyak props boolean, pecah atau terima `children`.

Yang sudah tersedia:

| Kebutuhan | Pakai |
| --- | --- |
| Kerangka halaman dashboard | `templates/page-template` |
| Kartu berjudul | `molecules/section-card` |
| Angka ringkasan | `molecules/stat-card` |
| Isian form | `molecules/text-field`, `amount-field`, `select-field`, `search-select-field`, `choice-field`, `check-field`, `past-date-field` |
| Tabel berhalaman | `molecules/paginated-table` |
| Skeleton | `molecules/table-skeleton`, `form-skeleton`, `field-skeleton` |
| Keadaan kosong di dashboard | `molecules/empty-state` |
| Pesan dengan ilustrasi | `molecules/illustrated-message`, adegannya dari `atoms/doodle` |
| Konfirmasi sebelum menghapus | `molecules/confirm-dialog` |
| Kabar hasil aksi | `molecules/show-action-toast`, sudah dipanggil `use-api-action` dan tercatat di lonceng notifikasi |
| Panel mengambang di pojok bawah | `molecules/floating-panel` |
| Tombol pilih foto atau file | `molecules/file-picker` |
| Lewati ke isi halaman | `molecules/skip-link` |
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
| `use-open-state` | Buka-tutup dialog atau isian di tempat, tertutup sendiri saat pindah halaman |
| `use-inline-editing` | Buka isian di tempat, lalu fokus kembali ke tombolnya saat ditutup |
| `use-dismissed` | Menutup sesuatu sampai periodenya ganti, misalnya sampai login berikutnya |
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
