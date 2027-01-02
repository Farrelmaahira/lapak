import type { DailySale } from "../types";

export default function expandDays(
  totalsByMonth: Record<string, number[]>,
): DailySale[] {
  return Object.entries(totalsByMonth).flatMap(([month, totals]) =>
    totals.map((total, index) => ({
      date: `${month}-${String(index + 1).padStart(2, "0")}`,
      total,
    })),
  );
}
