import type { TaxRule } from "../types";
import sources from "./sources";

const dutyRules = {
  sanksi: {
    title: "Telat bayar atau telat lapor pajak pusat",
    facts:
      "Telat lapor SPT Tahunan perorangan kena denda Rp100.000. Denda ini tetap, tidak bertambah. Telat bayar kena bunga per bulan yang terus bertambah sampai dibayar. Tarif bunganya diumumkan Kemenkeu dan berubah-ubah, contohnya 1,05% per bulan untuk Desember 2026. Ada program pengurangan sanksi dari PMK 71/2026 sampai 30 Juni 2027. Besarnya tergantung jenis sanksi dan kapan dilunasi, jadi cek syaratnya di halaman DJP. Kalau sudah telat, tetap bayar dan lapor secepatnya supaya bunganya tidak bertambah.",
    sources: [sources.uuKup, sources.tarifBunga, sources.pmk71],
  },
  sp2dk: {
    title: "Dapat surat SP2DK dari kantor pajak",
    facts:
      "SP2DK adalah surat yang minta penjelasan soal data pajak. Belum tentu pemilik salah. Jawab paling lama 14 hari sejak surat terbit di akun Coretax atau sejak dikirim. Kalau butuh waktu, kirim pemberitahuan tertulis sebelum 14 hari itu habis untuk dapat tambahan paling lama 7 hari. Kalau memang ada yang kurang, penuhi kewajibannya. Kalau datanya tidak cocok, jelaskan dan lampirkan bukti. Jawabannya bisa lewat akun Coretax, pos, datang ke kantor pajak, atau video conference. Kalau didiamkan, DJP bisa lanjut ke pembahasan. Untuk memastikan suratnya asli, tanya Kring Pajak 1500200.",
    sources: [sources.pmk111],
  },
  catatan: {
    title: "Catatan yang wajib dibuat dan disimpan",
    facts:
      "Usaha perorangan yang omzetnya tidak lebih dari Rp4,8 miliar setahun cukup pencatatan, tidak wajib pembukuan. Catat penjualan urut tanggal sesuai kejadian sebenarnya dan simpan buktinya. Boleh elektronik. Simpan 10 tahun untuk pajak pusat dan 5 tahun untuk pajak daerah seperti PBJT.",
    sources: [sources.pmk81, sources.pp35],
  },
  karyawan: {
    title: "Pajak gaji karyawan (PPh 21)",
    facts:
      "Pemilik usaha yang menggaji karyawan wajib memotong PPh 21 dari gaji, menyetornya paling lambat tanggal 15, dan melaporkannya paling lambat tanggal 20 bulan berikutnya. Untuk karyawan bulanan, tarif potongannya 0% kalau gaji kotor sebulan sampai Rp5,4 juta untuk yang lajang tanpa tanggungan, lajang dengan 1 tanggungan, atau menikah tanpa tanggungan. Batasnya Rp6,2 juta untuk yang menikah dengan 1 atau 2 tanggungan, dan Rp6,6 juta untuk yang menikah dengan 3 tanggungan. Di atas itu, hitungannya pakai tabel resmi, jadi tanyakan ke KPP.",
    sources: [sources.pmk168, sources.pp58, sources.pmk81],
  },
  salahBayar: {
    title: "Terlanjur bayar padahal tidak kena",
    facts:
      "Kalau sudah bayar PPh Final padahal omzet setahun belum lewat Rp500 juta, kelebihannya bisa diminta kembali. Namanya permohonan pengembalian pajak yang seharusnya tidak terutang. Simpan bukti bayarnya dan tanyakan cara mengajukannya ke KPP.",
    sources: [sources.pmk164, sources.pmk81],
  },
  bantuan: {
    title: "Tanya ke siapa kalau masih bingung",
    facts:
      "Untuk pajak pusat dan Coretax, hubungi Kring Pajak 1500200 atau datang ke KPP, yaitu kantor pajak tempat pemilik terdaftar. Untuk PBJT, tanya Bapenda kota. Untuk pemeriksaan, sengketa, atau nilai besar, pakai konsultan pajak yang punya izin.",
    sources: [sources.lapor],
  },
} satisfies Record<string, TaxRule>;

export default dutyRules;
