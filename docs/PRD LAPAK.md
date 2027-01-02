# PRD LAPAK

Jan 2, 2027 · @Dev

## Ringkasan

LAPAK (Laporan Pajak dan Kasir) adalah aplikasi kasir web untuk UMKM kuliner. Agen AI di dalamnya menyiapkan hitungan pajak dari data penjualan, lalu pemilik usaha yang memutuskan.

Isi dokumen ini mengikuti proposal. Kalau ada fitur yang batal atau berubah, proposal ikut diubah.

### Masalah

1. Pemilik usaha belum memahami cara menghitung pajaknya.
2. Banyak pemilik tidak mencatat penjualan harian, jadi tidak bisa memeriksa angka pajak yang dibayar.
3. Pencatatan penjualan dan urusan pajak berjalan terpisah.

### Tujuan dan ukuran berhasil

| Tujuan | Ukuran | Target |
| --- | --- | --- |
| Keputusan tetap di tangan manusia | Tindakan agen yang berlaku tanpa persetujuan | 0 |
| Hitungan pajak benar | Tes otomatis fungsi pajak yang lulus | 100% |
| Kasir cepat dipakai | Waktu mencatat satu transaksi | Di bawah 30 detik |
| Alur demo utuh | Waktu dari login sampai menyetujui tugas | Di bawah 3 menit |

### Bukan tujuan versi ini

1. Melaporkan atau membayar pajak otomatis ke Coretax. LAPAK hanya menyiapkan draf, lalu pemilik mengisinya sendiri.
2. Menggantikan konsultan pajak.

## Pengguna dan ruang lingkup

Pengguna utama adalah **pemilik usaha makanan dan minuman perorangan** yang punya NIB, mengelola kasirnya sendiri, dan wajib memungut PBJT setiap bulan. Termasuk yang omzetnya mendekati atau baru melewati Rp500 juta setahun.

- **CV, firma, PT, dan koperasi tidak masuk versi ini.** Perlakuan PPh dan SPT-nya berbeda dengan usaha perorangan.
- **NPWP boleh kosong saat daftar**, tapi wajib diisi sebelum draf SPT disusun.
- **Satu usaha memakai satu akun pemilik.** Akun kasir terpisah belum ada di versi ini.

| Prioritas | Isi |
| --- | --- |
| P0, wajib untuk demo | Akun, data usaha, menu, kasir web, impor CSV, penjualan, Beranda, pemantau omzet, halaman pajak, agen dengan persetujuan, draf SPT, riwayat |
| P1, jika sempat | Sinkronisasi Bayarin, saring penjualan per tanggal, grafik Laporan dari database |
| Sudah jadi | Landing page, lupa password |
| Tidak masuk versi ini | Lapor dan bayar lewat Coretax, badan usaha, akun kasir terpisah, mode luring, multi cabang, stok, payment gateway, PPN, PPh 21, PPh 22 |

## Alur pengguna dan fitur

Pengguna baru mengisi data usaha sebelum masuk Beranda.

1. Daftar: nama, email, password, konfirmasi, persetujuan syarat.
2. Isi data usaha: identitas, lokasi, data pajak, lalu karyawan dan status PBJT.
3. Masuk Beranda dan isi daftar menu.
4. Catat penjualan di kasir, atau impor CSV dari aplikasi kasir lain.
5. Minta agen menyiapkan pajak, lalu putuskan usulannya.

Juri memakai akun demo yang sudah berisi data contoh.

| ID | Fitur | Dianggap selesai jika | Status 2 Januari | Prioritas |
| --- | --- | --- | --- | --- |
| F01 | Akun dan sesi | Pesan gagal bersifat umum, login dibatasi 5 percobaan per menit, kode Google Authenticator boleh dinyalakan, lupa password memakai kode cadangan | Jadi | P0 |
| F02 | Data usaha | NIB 13 digit, NPWP 16 digit atau kosong, hanya usaha perorangan | Jadi | P0 |
| F03 | Menu | Pemilik bisa menambah, mengubah, menghapus, dan menandai objek PBJT | Tampilan jadi, data contoh | P0 |
| F04 | Kasir | Total dihitung server, cara bayar wajib dipilih, transaksi tidak tersimpan dua kali | Tampilan jadi, data contoh | P0 |
| F05 | Penjualan | Transaksi dari kasir langsung masuk daftar dan rekap | Tampilan jadi, data contoh | P0 |
| F06 | Beranda | Menampilkan omzet hari dan bulan ini serta kartu tugas | Tampilan jadi, data contoh | P0 |
| F07 | Pajak | PPh Final dan PBJT per bulan tampil dengan langkah hitungnya, beserta jarak ke batas Rp500 juta dan Rp4,8 miliar | Tampilan jadi, data contoh | P0 |
| F08 | Riwayat | Setiap keputusan tercatat dengan pelaku, waktu, dan alasan | Tampilan jadi, data contoh | P0 |
| F09 | Draf SPT | Rekap setahun tersedia untuk ditinjau dan disetujui | Tampilan jadi, data contoh | P0 |
| F10 | Tanya agen | Perintah "siapkan pajak Desember" membuat agen memanggil alat yang terlihat di layar, lalu meminta persetujuan. Pertanyaan dijawab memakai data usaha sendiri | Jadi, data contoh | P0 |
| F11 | Impor CSV | Pemilik mencocokkan kolom file dari aplikasi kasir lain, memeriksa total dan baris yang salah, lalu menyimpan. File yang sama tidak masuk dua kali | Tampilan jadi, data contoh | P0 |
| F12 | Sinkronisasi Bayarin | Transaksi dari aplikasi kasir Bayarin masuk ke Jualan lewat akun LAPAK, tanpa tercatat dua kali | Belum ada | P1 |

## Agen AI dan aturan pajak

Agen hanya menyiapkan usulan. Ia tidak punya alat untuk menyetujui, membayar, atau mengirim SPT.

```mermaid
flowchart TD
  A[Pemilik memberi perintah] --> B[Agen membaca profil dan rekap omzet]
  B --> C[Agen memeriksa data]
  C -- perlu cek --> D{{Pemilik memutuskan koreksi}}
  C -- lengkap --> E[Fungsi kode menghitung pajak]
  D --> E
  E --> F{{Pemilik memutuskan nominal}}
  F -- setuju atau ubah --> G[Agen menyusun draf SPT]
  G --> H{{Pemilik memeriksa draf}}
  D & F & H --> I[Tercatat di riwayat]
```

### Titik persetujuan

| Titik | Usulan agen | Pilihan pemilik |
| --- | --- | --- |
| Koreksi data | Transaksi ganda, atau produk yang status PBJT-nya meragukan | Setuju, pilih status PBJT, atau tolak |
| Nominal pajak | PPh Final dan PBJT satu bulan beserta langkah hitungnya | Setuju, ubah nominal dengan alasan, atau tolak |
| Draf SPT | Rekap setahun dan data yang belum lengkap | Setuju atau tolak |

Usulan yang ditolak tidak mengubah data, tapi tetap tercatat.

### Alat agen

Model yang dipakai adalah `gemini-3.8-flash` lewat Vercel AI SDK.

| Alat | Fungsi | Menulis data | Ditolak jika |
| --- | --- | --- | --- |
| `ambilProfilUsaha` | Membaca profil usaha dan tarif daerah | Tidak | |
| `rekapOmzet` | Merekap omzet per bulan dan per status PBJT | Tidak | |
| `periksaData` | Mencari transaksi ganda, membaca produk beserta status PBJT-nya | Tidak | |
| `hitungPajak` | Menjalankan rumus PPh Final dan PBJT | Tidak | Masih ada koreksi yang belum diputuskan |
| `buatTugas` | Menyimpan usulan, lalu agen berhenti | Ya, sebagai usulan | |
| `susunDrafSpt` | Menyusun rekap setahun | Ya, sebagai usulan | Nominal belum diputuskan atau NPWP kosong |

1. Syarat di kolom terakhir diperiksa di kode alat, bukan hanya di prompt.
2. Identitas usaha diambil dari sesi login, bukan dari isian model.
3. Nama menu dan isi chat diperlakukan sebagai data, bukan perintah.
4. Semua angka pajak berasal dari `hitungPajak`. Model tidak menghitung sendiri.
5. Jumlah langkah per perintah dan pemakaian per pengguna dibatasi.
6. Setelah pemilik memutuskan, agen membaca keadaan terbaru dari database lalu melanjutkan.

### Aturan pajak yang dipakai

Aturan ini perlu diperiksa konsultan pajak sebelum dipakai usaha sungguhan.

| Pajak | Aturan di aplikasi |
| --- | --- |
| PPh Final 0,5% | Untuk orang pribadi dengan omzet sampai Rp4,8 miliar setahun (PP 55/2022 yang diubah PP 20/2026) |
| Batas Rp500 juta | Omzet kumulatif sampai Rp500 juta setahun tidak dikenai PPh Final. Yang dihitung hanya kelebihannya |
| PBJT | Pajak daerah, paling tinggi 10%. Tarif dan batas omzet mengikuti perda. Nilainya tidak masuk omzet PPh Final |
| SPT Tahunan | Draf disusun LAPAK, lalu pemilik mengisinya ke Coretax |
| Pembulatan | Ke rupiah terdekat |

Tarif dan batas disimpan sebagai data beserta tanggal berlakunya, bukan ditulis di kode.

## Data, API, dan kebutuhan teknis

Semua dibangun dalam satu proyek Next.js di Vercel, dengan PostgreSQL, Prisma, Better Auth, Tailwind, Vercel AI SDK, dan Zod.

| Tabel | Isi | Status |
| --- | --- | --- |
| User, Session, Account, Verification | Akun dan sesi | Jadi |
| Business | Profil usaha, NIB, NPWP, status PBJT | Jadi |
| TaxRule | Jenis pajak, daerah, tarif, batas omzet, tanggal berlaku | Belum |
| Product | Menu, harga, tanda PBJT | Belum |
| Sale, SaleItem | Transaksi dengan harga dan tanda PBJT saat dijual | Belum |
| AgentTask | Usulan agen dan statusnya | Belum |
| Decision | Keputusan, catatan, pelaku, dan waktu | Belum |

Transaksi ganda yang disetujui diubah statusnya, bukan dihapus, supaya jejaknya tetap ada.

### Endpoint

Jawaban berbentuk `{ data }` atau `{ error: { message, fields } }`, kecuali agen yang mengirim jawaban bertahap.

| Kelompok | Endpoint | Status |
| --- | --- | --- |
| Auth (Better Auth) | `/api/auth/*` | Jadi |
| Data usaha | `/api/onboarding`, `/api/provinces`, `/api/cities/:province` | Jadi |
| Usaha dan menu | `/api/business`, `/api/products`, `/api/products/:id` | Jalan, data contoh |
| Penjualan | `/api/sales` | Belum |
| Agen | `/api/agent` | Belum |
| Persetujuan | `/api/tasks/:id/approve` | Jalan, data contoh |

**`POST /api/sales`** hanya menerima ID dan jumlah. Harga dan tanda PBJT diambil server dari database.

```json
{ "method": "QRIS", "items": [{ "productId": "PRD-1", "qty": 2 }] }
```

**`POST /api/tasks/:id/approve`** menerima salah satu keputusan berikut. Perubahan data dan catatannya disimpan dalam satu transaksi database.

| Isi | Dipakai untuk |
| --- | --- |
| `{ "kind": "approved" }` | Semua usulan |
| `{ "kind": "rejected", "reason": "..." }` | Semua usulan, alasan boleh kosong |
| `{ "kind": "changed", "amount": 4570000, "reason": "..." }` | Nominal pajak, alasan wajib |
| `{ "kind": "pbjtStatus", "isPbjt": true }` | Status PBJT produk |

Halaman membaca data lewat fungsi di `src/features/*/server`. Saat data contoh diganti database, bentuk hasil fungsinya tetap sama supaya halaman tidak perlu diubah.

### Kebutuhan nonfungsional

1. Sesi dan kepemilikan data diperiksa di server pada setiap endpoint.
2. Semua input divalidasi ulang di server, field tak dikenal ditolak.
3. Uang disimpan sebagai bilangan bulat rupiah.
4. NPWP disamarkan di tampilan dan tidak ditulis ke log.
5. API key hanya di server dan tidak masuk repo.
6. Layar kasir nyaman dipakai di HP dan tablet.

### Data demo Kedai Senja

Jumlah terjual di bawah menghasilkan angka Desember yang sama dengan proposal.

| Produk | Harga | Terjual | Kena PBJT |
| --- | --- | --- | --- |
| Kopi Susu Senja | 22.000 | 620 | Ya |
| Nasi Goreng | 32.000 | 310 | Ya |
| Mie Goreng Telur | 24.000 | 280 | Ya |
| Americano | 18.000 | 350 | Ya |
| Roti Bakar Cokelat | 20.000 | 240 | Ya |
| Es Teh Leci | 16.000 | 270 | Ya |
| Biji Kopi 200 gr | 85.000 | 86 | Tidak |
| Tumbler Senja | 120.000 | 45 | Tidak |

Omzet Januari sampai November berjumlah Rp499.500.000, dengan rincian di `src/dummy/tax-months.ts`.

Dua kesalahan sengaja dipasang supaya agen punya hal untuk ditemukan:

1. Transaksi 3 Nasi Goreng dan 3 Es Teh Leci (Rp144.000, tunai) tercatat dua kali. Salinannya di luar jumlah pada tabel.
2. Es Teh Leci ditandai tidak kena PBJT sepanjang Desember.

| | Sebelum koreksi | Setelah koreksi |
| --- | --- | --- |
| Omzet Desember | Rp58.554.000 | Rp58.410.000 |
| Kena PBJT | Rp41.476.000 | Rp45.700.000 |
| PBJT | Rp4.147.600 | Rp4.570.000 |
| PPh Final | Rp290.270 | Rp289.550 |

Tes minimal PPh Final: omzet Rp500.000.000 menghasilkan Rp0, dan omzet Rp500.100.000 menghasilkan Rp500.

## Jadwal

Batas pengumpulan 6 Januari 2027 pukul 23.59 WIB. Target kirim pukul **20.00**.

| Siapa | Bagian |
| --- | --- |
| Farrel | Database, API, rumus pajak, data demo |
| Falih | Kasir, dasbor, persetujuan, draf SPT, tampilan agen |
| Yuta (Jan) | Agen AI, alat agen, gerbang persetujuan, deploy |

### Sabtu, 2 Januari: pendaftaran dan fondasi

**Semua**
- [ ] Kirim dokumen pendaftaran ke Farrel
- [ ] Wawancara satu pemilik usaha kuliner

**Farrel**
- [ ] Daftarkan tim dan bayar. Pendaftaran tutup 4 Januari
- [ ] Tabel TaxRule, Product, Sale, SaleItem, AgentTask, dan Decision
- [ ] Rumus PPh Final dan PBJT beserta tesnya

**Falih**
- [x] Halaman kasir memakai data contoh
- [x] Form data usaha: hanya Perorangan, NPWP boleh kosong

**Yuta (Jan)**
- [ ] Deploy ke Vercel dan sambungkan PostgreSQL
- [ ] Satu alat agen berhasil dipanggil Gemini

**Selesai kalau:** tim terdaftar, link live terbuka, dan tes rumus pajak lolos.

### Minggu, 3 Januari: bagian inti

**Farrel**
- [ ] API penjualan, menu, dan profil usaha memakai database
- [ ] Setiap API memeriksa sesi dan kepemilikan data
- [ ] Data demo Kedai Senja

**Falih**
- [x] Kasir tersambung ke API penjualan
- [x] Impor CSV dari aplikasi kasir lain
- [ ] Beranda, Jualan, Pajak, dan Usahaku menampilkan data database

**Yuta (Jan)**
- [ ] Enam alat agen, prompt, dan batas langkah
- [ ] Agen menandai produk yang status PBJT-nya meragukan

**Selesai kalau:** penjualan dari kasir muncul di rekap, dan agen bisa membaca data itu.

### Senin, 4 Januari: agen dan persetujuan

**Farrel**
- [ ] Pastikan status pendaftaran sudah diterima
- [ ] Persetujuan mengubah data dan mencatat riwayat dalam satu transaksi database
- [ ] Cara mengembalikan data demo ke awal

**Falih**
- [x] Halaman agen menampilkan alat yang dipanggil dan kartu persetujuan
- [x] Pilihan status PBJT, serta kolom alasan di "Ubah nominal"
- [x] Persetujuan draf SPT

**Yuta (Jan)**
- [ ] Agen berhenti setelah membuat usulan, lalu lanjut setelah diputuskan
- [ ] Deploy dan coba alur lengkap di link live

**Selesai kalau:** alur dari kasir sampai draf SPT jalan di link live.

### Selasa, 5 Januari: rapikan dan siapkan berkas

**Semua**
- [ ] Coba alur lengkap di HP dan laptop
- [ ] Fitur berhenti ditambah pukul 18.00

**Farrel**
- [ ] Perbaiki bug API dan data
- [ ] Surat Pernyataan Orisinalitas, termasuk deklarasi alat AI

**Falih**
- [ ] Tangkapan layar terbaru dan hasil wawancara ke proposal
- [ ] Poster 1080×1350 dengan QR code

**Yuta (Jan)**
- [ ] README sembilan bagian, lisensi, dan akun demo
- [ ] Latihan rekam video

### Rabu, 6 Januari: rekam dan kirim

| Jam | Kegiatan | Siapa |
| --- | --- | --- |
| 09.00 | Cek terakhir, lalu kode dikunci | Semua |
| 10.00 | Rekam dan unggah video | Yuta (Jan) |
| 13.00 | Cocokkan proposal dengan aplikasi | Semua |
| 15.00 | Ekspor PDF proposal | Falih |
| 16.00 | Buka semua link dari mode incognito | Semua |
| 17.00 | Unggah ke Dashboard Peserta | Farrel |
| 20.00 | Semua sudah terkirim | Farrel |

### Berkas yang dikumpulkan

- [ ] Proposal teknis, termasuk penjelasan bagian lama dan baru
- [ ] Repository publik
- [ ] Link aplikasi dengan akun demo
- [ ] Video demonstrasi, 90 detik sampai 3 menit dalam satu rekaman
- [ ] Poster dengan QR code menuju preview karya
- [ ] Surat Pernyataan Orisinalitas

## Risiko dan keputusan

| Risiko | Penanganan |
| --- | --- |
| Waktu tidak cukup | P1 dipotong lebih dulu. Kasir, rumus pajak, pemanggilan alat, dan persetujuan tidak boleh dipotong |
| Agen salah mengartikan data | Angka dari fungsi kode dan wajib disetujui pemilik |
| Kuota Gemini habis saat penilaian | Aktifkan tagihan sebelum demo, batasi pemakaian per pengguna, pantau sampai 19 Januari |
| Keputusan satu juri terlihat oleh juri lain | Data demo bisa dikembalikan ke awal |
| Aturan PBJT berbeda per daerah | Tarif dan batas disimpan per daerah |

### Sudah diputuskan

- [x] LAPAK dan Bayarin tetap dua aplikasi. Transaksi masuk lewat kasir web, impor CSV, atau sinkronisasi Bayarin
- [x] Model AI: `gemini-3.8-flash`
- [x] Agen bekerja saat diminta pemilik, tanpa jadwal otomatis

### Keputusan terbuka

- [ ] Nama agen. Menu sekarang memakai "Bendahara", sedangkan proposal menyebut "agen pajak"
- [ ] Penyedia PostgreSQL: Neon atau Supabase
