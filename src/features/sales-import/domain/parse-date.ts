import type { DateOrder } from "../types";

const MONTH_NAMES = ["jan", "feb", "mar", "apr", "mei|may", "jun", "jul", "agu|aug|ags", "sep", "okt|oct", "nov", "des|dec"];

/** Hasilnya YYYY-MM-DD, atau null kalau tanggalnya tidak ada di kalender. */
export default function parseDate(text: string, order: DateOrder): string | null {
  // Jam UTC bisa jatuh di tanggal yang berbeda dengan jam Indonesia.
  if (/\dZ$/i.test(text)) return null;
  const iso = text.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?!\d)/);
  const named = text.match(/^(\d{1,2})[\s-]+([a-z]{3})[a-z]*[\s,-]+(\d{4})(?!\d)/i);
  const numeric = text.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4}|\d{2})(?!\d)/);

  let parts: (string | number)[];
  if (iso) parts = iso.slice(1);
  else if (named) {
    const month = MONTH_NAMES.findIndex((names) => names.split("|").includes(named[2].toLowerCase()));
    parts = [named[3], month + 1, named[1]];
  } else if (numeric) {
    const [, first, second, year] = numeric;
    const fullYear = year.length === 2 ? `20${year}` : year;
    parts = order === "dmy" ? [fullYear, second, first] : [fullYear, first, second];
  } else return null;

  const [year, month, day] = parts.map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  const isReal = date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
  return isReal ? date.toISOString().slice(0, 10) : null;
}
