import type { TaxRule } from "../types";
import sources from "./sources";

const pbjtRules = {
  pbjt: {
    title: "PBJT, pajak makan dan minum",
    facts:
      "Pajak daerah yang dibayar pembeli. Pemilik usaha memungutnya lalu menyetorkan ke pemda, jadi itu uang titipan, bukan pendapatan. Kena untuk tempat makan yang menyediakan meja, kursi, atau alat makan, dan untuk katering. Di Kota Bandung tarifnya 10% dari yang dibayar pembeli. Di Kota Bandung tidak kena kalau omzetnya tidak lebih dari Rp10 juta sebulan. Makanan dari pabrik dan dari toko swalayan yang tidak cuma menjual makanan juga tidak kena. Kota lain punya perda sendiri, jadi tarif dan batasnya bisa beda.",
    sources: [sources.perdaBandung],
  },
  pbjtBayar: {
    title: "Kapan setor dan lapor PBJT",
    facts:
      "Dihitung tiap bulan. Tanggal pastinya ditetapkan kepala daerah. Aturan pusat cuma memberi batas paling longgar: bayar 10 hari kerja dan lapor SPTPD (laporan pajak daerah) 15 hari kerja setelah bulan itu berakhir. Kotamu boleh menetapkan lebih cepat. Tanggal untuk Kota Bandung belum ada di catatan ini, jadi tanyakan ke Bapenda Kota Bandung. Kalau kurang bayar ada bunga 1% per bulan, paling lama 24 bulan.",
    sources: [sources.pp35],
  },
  ppn: {
    title: "PPN untuk makanan dan kapan wajib jadi PKP",
    facts:
      "PPN adalah pajak pusat atas penjualan barang dan jasa. Yang memungut cuma PKP, yaitu pengusaha yang sudah dikukuhkan kantor pajak. Makanan dan minuman dari restoran, rumah makan, warung, dan katering tidak kena PPN, dimakan di tempat maupun dibawa pulang, karena sudah jadi urusan pajak daerah (PBJT). Makanan yang tetap kena PPN: dari toko swalayan yang tidak cuma menjual makanan, pabrik makanan, dan lounge bandara. Wajib jadi PKP kalau omzet setahun lewat Rp4,8 miliar, daftarnya paling lambat akhir tahun buku saat batas itu lewat. Cara menghitung batas PKP ikut aturan PPN, jadi tanyakan ke KPP.",
    sources: [sources.pmk70, sources.pmk164, sources.faqPp20],
  },
} satisfies Record<string, TaxRule>;

export default pbjtRules;
