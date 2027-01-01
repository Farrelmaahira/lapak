# PRD LAPAK

Jan 2, 2027 · @Dev

## Ringkasan

LAPAK (Laporan Pajak dan Kasir) adalah aplikasi kasir untuk UMKM makanan dan minuman. Agen AI di dalamnya menyiapkan hitungan pajak dari data penjualan, lalu pemilik usaha yang memutuskan.

### Masalah

1. Pemilik usaha tidak sempat mempelajari aturan pajak.
2. Menyewa konsultan pajak terasa mahal untuk usaha kecil.
3. Pencatatan penjualan dan urusan pajak berjalan terpisah.

### Tujuan dan ukuran berhasil

Angka target di bawah masih usulan untuk disepakati tim.

| Tujuan | Ukuran | Target |
| --- | --- | --- |
| Keputusan tetap di tangan manusia | Tindakan agen yang berlaku tanpa persetujuan | 0 |
| Hitungan pajak benar | Tes otomatis fungsi pajak yang lulus | 100% |
| Kasir cepat dipakai | Waktu mencatat satu transaksi | Di bawah 30 detik |
| Alur demo utuh | Waktu dari login sampai menyetujui tugas | Di bawah 3 menit |

### Bukan tujuan versi ini

1. Melaporkan atau membayar pajak otomatis ke Coretax.
2. Menggantikan konsultan pajak.

## Pengguna dan ruang lingkup

Pengguna utama adalah pemilik UMKM makanan dan minuman yang sudah punya NIB dan NPWP. Badan usaha (CV, firma, PT, koperasi) juga wajib punya akta dan SK dari Kementerian Hukum.

| Peran | Boleh melakukan |
| --- | --- |
| Owner | Semua fitur usahanya, termasuk menyetujui tugas agen |
| Kasir | Melihat menu dan mencatat transaksi |
| Admin | Penanda internal, tidak bisa dipilih saat daftar |

| Prioritas | Isi |
| --- | --- |
| P0, wajib untuk demo | Akun, onboarding, menu, kasir web, penjualan, Beranda, halaman pajak, agen dengan persetujuan, riwayat |
| P1, jika sempat | Draf SPT, Tanya LAPAK, progres omzet, kelola akun kasir, ubah profil, lupa password, landing page |
| Tidak masuk versi ini | Pembayaran otomatis, lapor Coretax, stok, payment gateway, multi cabang, PPh 21 |

Platform utama adalah web. Pemakaian aplikasi kasir Flutter yang sudah ada belum diputuskan, jadi layar kasir web tetap masuk P0.

## Alur pengguna dan fitur

Pengguna baru harus lolos verifikasi email dan profil usaha sebelum masuk Beranda.

1. Daftar: nama, email, password, konfirmasi, persetujuan syarat.
2. Verifikasi email lewat link yang berlaku 24 jam.
3. Onboarding 3 langkah: akun sudah dibuat, isi data usaha, isi legalitas khusus badan usaha.
4. Menunggu sekitar 5 menit. Verifikasi ini simulasi dan harus disebut begitu di proposal dan video.
5. Masuk Beranda. Akun demo sudah terverifikasi dan berisi data contoh.

| ID | Fitur | Dianggap selesai jika | Prioritas |
| --- | --- | --- | --- |
| F01 | Akun dan sesi | Email wajib terverifikasi, pesan gagal bersifat umum, login dibatasi 5 percobaan per menit | P0 |
| F02 | Onboarding | NIB 13 digit, NPWP 16 digit, data legal wajib untuk badan usaha | P0 |
| F03 | Menu | Owner bisa tambah, ubah, nonaktifkan, dan menandai objek PBJT | P0 |
| F04 | Kasir | Total dihitung server, transaksi tidak tersimpan dua kali | P0 |
| F05 | Penjualan | Riwayat bisa disaring per tanggal | P0 |
| F06 | Beranda | Menampilkan omzet hari dan bulan ini serta kartu tugas | P0 |
| F07 | Pajak | PPh Final dan PBJT per bulan tampil dengan dasar hitungnya | P0 |
| F08 | Riwayat | Setiap keputusan tercatat dengan pelaku dan waktu | P0 |
| F09 | Draf SPT | Rekap setahun tersedia untuk ditinjau | P1 |
| F10 | Tanya LAPAK | Menjawab pertanyaan memakai data usaha sendiri | P1 |
| F11 | Kelola kasir | Owner bisa menambah dan menghapus akun kasir | P1 |

## Agen AI dan aturan pajak

Agen hanya menyiapkan tugas. Ia tidak punya alat untuk menyetujui, menghapus, atau mengubah peran. Nama agen belum diputuskan.

![Diagram: Tugas agen baru berlaku setelah Owner menyetujui (alur agen dan persetujuan)](images/chart-555eee408bc9ca6a.png)

+ Pemicu · jadwal harian atau tombol
+ Agen ambil data · penjualan dan kelengkapan
+ Hitung pajak · oleh fungsi kode, bukan model
+ Buat tugas · status PENDING
+ Owner meninjau (highlighted) · lihat angka dan dasarnya
+ Ubah draf · tetap PENDING
+ Setujui · status APPROVED
+ Tolak · status REJECTED
+ Tercatat di riwayat
+ Pemicu → Agen ambil data
+ Agen ambil data → Hitung pajak
+ Hitung pajak → Buat tugas
+ Buat tugas → Owner meninjau
+ Owner meninjau ↔ Ubah draf
+ Owner meninjau → Setujui
+ Owner meninjau → Tolak
+ Setujui → Tercatat di riwayat
+ Tolak → Tercatat di riwayat

| Alat agen (usulan) | Fungsi | Menulis data |
| --- | --- | --- |
| get\_sales\_summary | Rekap penjualan per periode | Tidak |
| check\_data\_completeness | Mencari data yang belum lengkap | Tidak |
| calculate\_pph\_final | Menghitung PPh Final | Tidak |
| calculate\_pbjt | Menghitung PBJT | Tidak |
| create\_task | Membuat tugas berstatus PENDING | Ya |
| draft\_spt (P1) | Menyusun draf rekap SPT | Ya, sebagai draf |

Agen mengambil identitas usaha dari sesi login. Nama menu dan isi chat diperlakukan sebagai data, bukan perintah.

### Aturan pajak yang dipakai

Aturan ini perlu divalidasi sebelum dipakai usaha sungguhan.

| Pajak | Aturan di aplikasi |
| --- | --- |
| PPh Final 0,5% | Untuk orang pribadi, perseroan perorangan, dan koperasi dengan omzet sampai Rp4,8 miliar per tahun (PP 55/2022 yang diubah PP 20/2026). Badan lain hanya bila masih dalam masa peralihan |
| Batas Rp500 juta | Khusus orang pribadi, omzet kumulatif sampai Rp500 juta per tahun tidak dikenai PPh Final |
| PBJT | Pajak daerah, paling tinggi 10%. Status dan tarif diatur per usaha karena perda berbeda. Nilainya tidak masuk omzet PPh Final |
| SPT Tahunan | Tetap wajib walaupun PPh Final nol |
| Usaha yang tidak berhak PPh Final | Aplikasi menampilkan rekap omzet saja, tanpa menghitung PPh Final |

## Data, API, dan kebutuhan teknis

Semua dibangun dalam satu proyek Next.js di Vercel, dengan Postgres (Neon atau Supabase), Prisma, Better Auth, Tailwind, shadcn/ui, Vercel AI SDK, dan Zod.

| Tabel | Isi |
| --- | --- |
| User, Session, Membership | Akun, sesi, dan peran per usaha |
| Business | Profil, legalitas, status PBJT, waktu verifikasi |
| Product | Menu, harga, tanda PBJT |
| Sale, SaleItem | Transaksi dengan harga saat dijual |
| TaxPeriod | Hitungan pajak per bulan |
| AgentTask, ApprovalLog | Tugas agen dan jejak keputusan |

### Endpoint

| Kelompok | Endpoint |
| --- | --- |
| Auth (Better Auth) | `/api/auth/sign-up/email`, `/sign-in/email`, `/sign-out`, `/get-session`, `/verify-email`, `/send-verification-email`, `/request-password-reset`, `/reset-password` |
| Usaha dan menu | `/api/business`, `/api/products`, `/api/products/:id`, `/api/staff` (P1) |
| Penjualan | `/api/sales`, `/api/sales/:id` (P1) |
| Pajak | `/api/dashboard/summary`, `/api/tax/periods`, `/api/tax/spt/:year` (P1) |
| Agen | `/api/agent/run`, `/api/agent/chat` (P1) |
| Tugas | `/api/tasks`, `/api/tasks/:id`, `/api/tasks/:id/approve`, `/api/tasks/:id/reject`, `/api/activity` |

### Kebutuhan nonfungsional

1. Hak akses diperiksa di server pada setiap endpoint.
2. Semua input divalidasi ulang di server, field tak dikenal ditolak.
3. Uang disimpan sebagai Decimal atau bilangan bulat.
4. NPWP disamarkan di tampilan dan tidak ditulis ke log.
5. API key hanya di server dan tidak masuk repo.
6. Layar kasir nyaman dipakai di HP dan tablet.

## Jadwal, risiko, dan keputusan terbuka

Batas pengumpulan 6 Januari 2027 pukul 23.59 WIB, jadi usulan target kirim pukul 21.00.

| Hari | Target |
| --- | --- |
| Sabtu, 2 Januari | Repo, skema data, auth, hak akses |
| Minggu, 3 Januari | Onboarding, menu, kasir, penjualan |
| Senin, 4 Januari | Fungsi pajak dan tesnya, agen, persetujuan |
| Selasa, 5 Januari | Beranda, riwayat, akun demo, deploy, README |
| Rabu, 6 Januari | Video, poster, finalisasi proposal, kirim |

### Berkas yang dikumpulkan

- [ ] Proposal teknis, termasuk penjelasan bagian lama dan baru jika memakai proyek sebelumnya
- [ ] Repository publik
- [ ] Link aplikasi dengan akun demo
- [ ] Video demonstrasi
- [ ] Poster dengan QR code menuju preview karya
- [ ] Surat Pernyataan Orisinalitas

### Risiko

| Risiko | Penanganan |
| --- | --- |
| Waktu tidak cukup | P1 dipotong lebih dulu |
| Email verifikasi tidak sampai karena domain pengirim belum terverifikasi | Uji di hari pertama, siapkan akun demo |
| Agen salah mengartikan data | Angka dari fungsi kode dan wajib disetujui Owner |
| Aturan PBJT berbeda per daerah | Tarif diisi per usaha |

### Keputusan terbuka

- [ ] Aplikasi Flutter ikut dipakai atau tidak
- [ ] Model dan penyedia AI
- [ ] Nama agen
- [ ] Logo final, dengan konsep tenda struk sebagai usulan
- [ ] Jadwal pemicu agen, dengan sekali sehari sebagai usulan
