import pages from "@/config/pages";

export const SIMPLER = "Jelasin lebih gampang";

export const DEFAULT_SUGGESTIONS = [
  "Kapan aku harus bayar pajak?",
  "Siapkan pajak Desember",
  "Buatkan laporan setahun",
];

export const PAGE_SUGGESTIONS: Record<string, string[] | undefined> = {
  [pages.sales.href]: [
    "Gimana jualanku bulan ini?",
    "Ada transaksi yang dobel?",
  ],
  [pages.products.href]: [
    "Cek tanda PBJT daganganku",
    "Dagangan mana yang paling laku?",
  ],
  [pages.reports.href]: [
    "Buatkan laporan 3 bulan terakhir",
    "Buatkan laporan setahun",
  ],
  [pages.tax.href]: [
    "Kenapa aku kena PPh Final?",
    "Cara bayar pajaknya gimana?",
  ],
  [pages.spt.href]: [
    "Apa yang masih kurang buat SPT?",
    "Cara lapor SPT di Coretax gimana?",
  ],
};
