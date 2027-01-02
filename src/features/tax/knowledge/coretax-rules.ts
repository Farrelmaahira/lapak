import type { TaxRule } from "../types";
import sources from "./sources";

const coretaxRules = {
  npwp: {
    title: "Daftar NPWP lewat Coretax",
    facts:
      "Buka coretaxdjp.pajak.go.id. 1. Klik Daftar di sini, pilih Perorangan. 2. Pilih Ya, Wajib Pajak Memiliki NIK. 3. Pilih Pendaftaran dengan Aktivasi NIK. 4. Isi datanya, pakai email dan nomor HP yang aktif karena ada kode OTP. 5. Ambil swafoto, klik Validasi Foto. 6. Centang pernyataan, klik Kirim Pengajuan. NPWP dikirim ke email berbentuk PDF, bukan kartu fisik.",
    sources: [sources.npwp],
  },
  coretaxAkun: {
    title: "Apa itu Coretax dan cara mengaktifkan akunnya",
    facts:
      "Coretax adalah situs resmi DJP untuk bayar dan lapor pajak. Kalau sudah punya NPWP tapi belum pernah memakai DJP Online, buka coretaxdjp.pajak.go.id. 1. Pilih Aktivasi Akun Wajib Pajak. 2. Centang pertanyaan Apakah Wajib Pajak sudah terdaftar. 3. Isi NPWP, klik Cari. 4. Ambil swafoto, klik Validasi Foto. 5. Isi email dan nomor HP yang terdaftar di DJP. Kalau sudah ganti, isi yang baru lalu masukkan kode OTP. 6. Centang pernyataan, klik Simpan. 7. Buka tautan aktivasi yang masuk ke email.",
    sources: [sources.akun],
  },
  kodeOtorisasi: {
    title: "Kode otorisasi, tanda tangan digital di Coretax",
    facts:
      "Kode otorisasi dipakai untuk menandatangani SPT secara digital. Setelah masuk Coretax: 1. Buka Portal Saya, pilih Permintaan Kode Otorisasi/Sertifikat Elektronik. 2. Di jenis sertifikat digital pilih kode otorisasi DJP. 3. Buat passphrase, yaitu kata sandi tanda tangan, dan jangan sampai lupa. 4. Centang pernyataan, klik Simpan. 5. Cek di Portal Saya, Profil Saya, Nomor Identifikasi Eksternal, tab Digital Certificate. Kalau masih Invalid, klik Periksa Status lalu Menghasilkan. Siap dipakai kalau statusnya Valid.",
    sources: [sources.otorisasi],
  },
  kodeBilling: {
    title: "Kode billing, nomor tagihan untuk bayar PPh Final",
    facts:
      "Setelah masuk Coretax: 1. Buka menu Pembayaran, pilih Layanan Mandiri Kode Billing. 2. Cek identitas, klik Lanjut. 3. Pilih kode pajak 411128-420 untuk PPh Final UMKM. 4. Pilih bulan dan tahun pajaknya. 5. Isi nominalnya. 6. Unduh kode billing. 7. Bayar lewat bank, kantor pos, atau lembaga lain yang resmi menerima setoran pajak. Kodenya aktif 7 hari. Kode yang belum dibayar bisa dilihat di Pembayaran, Daftar Kode Billing Belum Dibayar. PBJT tidak dibayar di Coretax karena itu pajak daerah.",
    sources: [sources.billing, sources.pmk81],
  },
  spt: {
    title: "Lapor SPT Tahunan di Coretax",
    facts:
      "SPT Tahunan adalah laporan pajak setahun. Untuk perorangan, batasnya 3 bulan setelah tahun pajak berakhir. Jadi SPT tahun 2026 paling lambat 31 Maret 2027. Pengguna PPh Final 0,5% melampirkan rekap omzet dan pajak tiap bulan, termasuk kalau pajaknya nol. Di Coretax: 1. Buka Surat Pemberitahuan (SPT), klik Buat Konsep SPT. 2. Pilih PPh Orang Pribadi, lalu SPT Tahunan dan tahunnya. 3. Pilih Normal untuk laporan pertama. 4. Klik ikon pensil, lalu Posting supaya sebagian data terisi otomatis. 5. Periksa dan lengkapi. 6. Klik Bayar dan Lapor. 7. Tanda tangani dengan kode otorisasi. Kalau ada yang salah setelah terkirim, buat lagi dengan model Pembetulan.",
    sources: [sources.lapor, sources.pmk81, sources.pmk164],
  },
} satisfies Record<string, TaxRule>;

export default coretaxRules;
