import type { DateRange } from "./date-range";

export default function isWholeMonths({ from, to }: DateRange) {
  const nextDay = new Date(to);
  nextDay.setUTCDate(nextDay.getUTCDate() + 1);
  return from.endsWith("-01") && nextDay.getUTCDate() === 1;
}
