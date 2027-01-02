import IMPORT_FIELDS from "../fields";
import type { ColumnMap, CsvFile, FieldKey, RowText } from "../types";

const FIELD_KEYS = Object.keys(IMPORT_FIELDS) as FieldKey[];

/** Baris yang berisi menu, tanpa baris kosong dan baris total di akhir laporan. */
export default function listRows({ rows, firstRow }: CsvFile, columns: ColumnMap) {
  const result: { row: number; text: RowText }[] = [];
  rows.forEach((cells, index) => {
    const text = Object.fromEntries(
      FIELD_KEYS.map((key) => [key, cells[columns[key] ?? -1] ?? ""]),
    ) as RowText;
    const isSummary = cells.some((cell) => /^(grand |sub ?)?total\b/i.test(cell));
    const hasNoOwner = !text.receipt && (!text.product || isSummary);
    if (hasNoOwner || (isSummary && !text.date)) return;

    // Sebagian POS mengisi nomor, tanggal, dan cara bayar hanya di menu pertama tiap transaksi.
    const previous = result.at(-1)?.text;
    if (previous && !text.receipt && !text.date && !text.method) {
      const { receipt, date, time, method } = previous;
      Object.assign(text, { receipt, date, time, method });
    }
    result.push({ row: firstRow + index, text });
  });
  return result;
}
