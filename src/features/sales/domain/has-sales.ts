import type { SalesData } from "../types";

/** Grafik butuh omzet harian, tabel butuh transaksi. Tanpa salah satunya, halaman dianggap kosong. */
export default function hasSales({ days, recent }: Pick<SalesData, "days" | "recent">) {
  return days.length > 0 && recent.length > 0;
}
