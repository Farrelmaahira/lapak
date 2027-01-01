import type { TaxBill } from "@/features/tax/types";

const taxBills: Record<"pphFinal" | "pbjt", TaxBill> = {
  pphFinal: {
    name: "PPh Final",
    period: "Desember 2026",
    amount: 289_550,
    due: "15 Januari 2027",
    reason:
      "Omzet setahun sampai Rp 500 juta bebas PPh Final. Desember ini omzetmu lewat, jadi yang dihitung cuma kelebihannya.",
    steps: [
      { label: "Omzet Januari sampai Desember", value: "Rp 557.910.000" },
      { label: "Bagian bebas pajak", value: "Rp 500.000.000" },
      { label: "Kelebihannya", value: "Rp 57.910.000" },
      { label: "Dikali tarif", value: "0,5%" },
      { label: "PPh Final", value: "Rp 289.550", strong: true },
    ],
  },
  pbjt: {
    name: "PBJT",
    period: "Desember 2026",
    amount: 4_570_000,
    due: "15 Januari 2027",
    reason:
      "PBJT dihitung dari makanan dan minuman yang kamu tandai kena PBJT. Biji kopi dan tumbler tidak ikut.",
    steps: [
      { label: "Omzet Desember", value: "Rp 58.410.000" },
      { label: "Tidak kena PBJT", value: "Rp 12.710.000" },
      { label: "Kena PBJT", value: "Rp 45.700.000" },
      { label: "Dikali tarif daerah", value: "10%" },
      { label: "PBJT", value: "Rp 4.570.000", strong: true },
    ],
  },
};

export default taxBills;
