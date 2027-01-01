import type { DateRange } from "./date-range";

export default function lastMonths(count: number, to: string): DateRange {
  const [year, month] = to.split("-").map(Number);
  const start = new Date(Date.UTC(year, month - count, 1));
  return { from: start.toISOString().slice(0, 10), to };
}
