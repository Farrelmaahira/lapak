import type { SptCheck } from "@/features/tax/types";

const sptChecks: SptCheck[] = [
  { label: "Omzet 12 bulan", detail: "Januari sampai Desember terisi", isComplete: true },
  { label: "Tanda PBJT", detail: "Semua dagangan sudah ditandai", isComplete: true },
  { label: "Bukti setor", detail: "PPh Final Desember belum ada buktinya", isComplete: false },
];

export default sptChecks;
