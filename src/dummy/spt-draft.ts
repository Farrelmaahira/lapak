import type { SptDraft } from "@/features/tax/types";
import taxMonths from "./tax-months";
import year from "./year";

const sptDraft: SptDraft = {
  year,
  summary: [
    { label: "Nama", value: "Sari Wulandari" },
    { label: "Usaha", value: "Kedai Senja" },
    { label: "Omzet setahun", value: "Rp 557.910.000" },
    { label: "Bagian bebas pajak", value: "Rp 500.000.000" },
    { label: "Omzet kena PPh Final", value: "Rp 57.910.000" },
    { label: "PPh Final setahun", value: "Rp 289.550" },
    { label: "Sudah disetor", value: "Rp 0" },
    { label: "Masih perlu disetor", value: "Rp 289.550", strong: true },
  ],
  checks: [
    { label: "Omzet 12 bulan", detail: "Januari sampai Desember terisi", isComplete: true },
    { label: "Tanda PBJT", detail: "Semua dagangan sudah ditandai", isComplete: true },
    { label: "Cara bayar", detail: "3 transaksi belum ada cara bayarnya", isComplete: false },
    { label: "Bukti setor", detail: "PPh Final Desember belum ada buktinya", isComplete: false },
  ],
  months: taxMonths,
};

export default sptDraft;
