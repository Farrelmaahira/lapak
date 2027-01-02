import type { TaxRule } from "../types";
import sources from "./sources";

const pphRules = {
  pphTarif: {
    title: "PPh Final 0,5% dan siapa yang boleh memakai",
    facts:
      "Pajak ke negara sebesar 0,5% dari omzet, bukan dari untung. Jadi tetap dihitung walau untungnya tipis atau usahanya rugi. Boleh dipakai usaha perorangan dan PT perorangan yang omzetnya paling banyak Rp4,8 miliar setahun, tanpa batas tahun. Koperasi juga boleh, paling lama 4 tahun. CV, firma, dan PT biasa yang terdaftar mulai 22 April 2026 tidak boleh. Yang terdaftar sebelum itu boleh memakai sampai jatah waktunya habis. Jasa profesi seperti dokter, notaris, agen asuransi, dan kreator konten tidak termasuk.",
    sources: [sources.pp20, sources.faqPp20],
  },
  pphBebas: {
    title: "Omzet Rp500 juta pertama bebas PPh",
    facts:
      "Untuk usaha perorangan, omzet Rp500 juta pertama dalam setahun tidak kena PPh. Omzet dijumlah terus dari Januari dan digabung dari semua cabang. Begitu lewat Rp500 juta, yang kena 0,5% cuma kelebihannya. Hitungannya mulai dari nol lagi tiap Januari. Contoh resmi di PP 55/2022: omzet setahun Rp1,2 miliar, bebas Rp500 juta, sisanya Rp700 juta kena 0,5%, jadi pajaknya Rp3,5 juta setahun. PT perorangan dan koperasi tidak dapat bebas Rp500 juta. Suami istri yang urusan pajaknya terpisah dapat Rp500 juta masing-masing.",
    sources: [sources.pp55, sources.pmk164],
  },
  pphOmzet: {
    title: "Uang apa saja yang dihitung omzet",
    facts:
      "Omzet adalah semua uang penjualan sebelum dikurangi apa pun: belum dipotong modal, gaji, sewa, atau diskon. Jadi omzet bukan untung. Aturannya tidak menyebut khusus komisi aplikasi pesan antar, jadi untuk itu tanyakan ke KPP.",
    sources: [sources.pp55, sources.faqPp20],
  },
  pphBayar: {
    title: "Kapan bayar PPh Final",
    facts:
      "Dihitung tiap bulan dan dibayar sendiri, paling lambat tanggal 15 bulan berikutnya. Contoh: pajak omzet Desember dibayar paling lambat tanggal 15 Januari. Kalau tanggal 15 jatuh di Sabtu, Minggu, libur nasional, atau cuti bersama, boleh dibayar di hari kerja berikutnya. Selama omzet setahun belum lewat Rp500 juta, tidak ada yang perlu dibayar. Setelah dibayar dan tervalidasi, laporan bulan itu dianggap beres, jadi tidak perlu lapor bulanan lagi.",
    sources: [sources.pmk81, sources.pmk164],
  },
  pphLewat: {
    title: "Kalau omzet setahun lewat Rp4,8 miliar",
    facts:
      "Kalau lewat di tengah tahun, tarif 0,5% tetap dipakai sampai akhir tahun itu. Mulai tahun berikutnya pajaknya dihitung dari laba dengan tarif umum, wajib pembukuan, dan tidak bisa balik ke 0,5%. Yang dijumlahkan adalah omzet semua usaha dan jasa profesi, termasuk milik pasangan, anak yang belum dewasa, dan PT perorangan yang didirikan. Gaji dan dividen tidak ikut dijumlahkan.",
    sources: [sources.pp20, sources.pp55, sources.faqPp20],
  },
  pphTarifUmum: {
    title: "Memilih tarif umum, bukan 0,5%",
    facts:
      "Pemilik boleh memilih dihitung dari laba dengan tarif umum. Caranya kirim pemberitahuan tertulis ke DJP paling lambat akhir tahun, dan berlaku mulai tahun berikutnya. Setelah pindah tidak bisa balik ke 0,5%. Sebaiknya dihitung dulu bareng konsultan pajak sebelum memutuskan.",
    sources: [sources.pmk164, sources.pp20],
  },
  pphDipotong: {
    title: "Katering atau jualan ke kantor dan pemerintah yang memotong pajak",
    facts:
      "Kalau pembelinya wajib memotong pajak, tunjukkan Surat Keterangan PPh Final supaya potongannya cuma 0,5%. Surat itu diminta ke DJP dan tercatat di akun Coretax. Kalau omzet setahun belum lewat Rp500 juta, cukup kasih surat pernyataan omzet supaya tidak dipotong. Minta dan simpan bukti potongnya. Bagian yang sudah dipotong tidak perlu disetor sendiri lagi.",
    sources: [sources.pmk164, sources.pp55, sources.faqPp20],
  },
  marketplace: {
    title: "Jualan lewat marketplace",
    facts:
      "Sejak 1 Oktober 2026 Shopee, Tokopedia, Blibli, dan Lazada memungut 0,5% dari omzet penjual. Ini bukan pajak tambahan, karena dihitung sebagai bagian dari PPh Final. Kalau omzet setahun sampai Rp500 juta, kirim surat pernyataan lewat marketplace-nya supaya tidak dipungut. Pengumuman DJP itu tidak menyebut aplikasi pesan antar makanan.",
    sources: [sources.marketplace],
  },
} satisfies Record<string, TaxRule>;

export default pphRules;
