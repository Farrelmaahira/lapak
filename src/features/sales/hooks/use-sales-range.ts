import { useState } from "react";
import lastMonths from "@/lib/last-months";
import type { DailySale } from "../types";

/** Rentang tanggal grafik penjualan, mulai dari beberapa bulan terakhir. */
export default function useSalesRange(days: DailySale[], months: number) {
  const limit = { from: days[0].date, to: days[days.length - 1].date };
  const [range, setRange] = useState(() => lastMonths(months, limit.to));
  return { range, limit, setRange };
}
