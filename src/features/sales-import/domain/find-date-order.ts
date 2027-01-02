import type { DateOrder } from "../types";

/** null kalau semua tanggalnya bisa dibaca dua arah, misalnya 02/01/2027. */
export default function findDateOrder(dates: string[]): DateOrder | null {
  const numeric = dates.flatMap((date) => {
    const match = date.match(/^(\d{1,2})[-/.](\d{1,2})[-/.]\d/);
    return match ? [[Number(match[1]), Number(match[2])]] : [];
  });
  if (numeric.some(([first]) => first > 12)) return "dmy";
  if (numeric.some(([, second]) => second > 12)) return "mdy";
  return numeric.every(([first, second]) => first === second) ? "dmy" : null;
}
