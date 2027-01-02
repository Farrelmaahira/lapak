import type { CsvFile } from "../types";
import guessColumns from "./guess-columns";
import parseCsv from "./parse-csv";

/** Laporan POS sering diawali nama toko dan periode sebelum judul kolomnya. */
const HEADER_SEARCH_ROWS = 20;
const MIN_COLUMNS = 3;

export default function readTable(name: string, text: string): CsvFile | null {
  const rows = parseCsv(text);
  const candidates = rows.slice(0, HEADER_SEARCH_ROWS).map((cells, index) => ({
    index,
    filled: cells.filter(Boolean).length,
    columns: guessColumns(cells),
  }));
  const [header] = candidates
    .filter(({ filled }) => filled >= MIN_COLUMNS)
    .toSorted((a, b) => Object.keys(b.columns).length - Object.keys(a.columns).length);
  if (!header || header.index === rows.length - 1) return null;

  const cells = rows[header.index];
  const headers = cells.map((cell, index) => {
    const isUnique = cell && cells.indexOf(cell) === cells.lastIndexOf(cell);
    return isUnique ? cell : `${cell || "Tanpa judul"} (kolom ${index + 1})`;
  });
  return {
    name,
    headers,
    rows: rows.slice(header.index + 1),
    firstRow: header.index + 2,
    columns: header.columns,
  };
}
