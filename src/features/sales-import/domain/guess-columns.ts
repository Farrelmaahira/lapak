import IMPORT_FIELDS from "../fields";
import type { ColumnMap, FieldKey } from "../types";

/** Mencocokkan judul kolom dengan nama yang umum. Sisanya dipilih pemilik. */
export default function guessColumns(headers: string[]): ColumnMap {
  const names = headers.map((header) =>
    header
      .toLowerCase()
      .replace(/[^a-z]+/g, " ")
      .replace(/ (rp|idr)\b/g, "")
      .trim(),
  );
  const columns: ColumnMap = {};
  const used = new Set<number>();
  for (const [key, { aliases }] of Object.entries(IMPORT_FIELDS)) {
    const index = aliases
      .map((alias) => names.findIndex((name, at) => name === alias && !used.has(at)))
      .find((at) => at !== -1);
    if (index === undefined) continue;
    columns[key as FieldKey] = index;
    used.add(index);
  }
  return columns;
}
