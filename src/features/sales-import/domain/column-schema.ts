import { z } from "zod";
import IMPORT_FIELDS from "../fields";
import type { ColumnMap, CsvFile, FieldKey } from "../types";
import findMethod from "./find-method";

const MAX_UNKNOWN_METHODS = 10;

/** Memeriksa pilihan kolom dari form. Isian formnya judul kolom, hasilnya nomor urut kolom. */
export default function columnSchema({ headers, rows }: Pick<CsvFile, "headers" | "rows">) {
  return z.record(z.string(), z.string()).transform((form, context) => {
    const columns: ColumnMap = {};
    const owners = new Map<number, string>();
    const reject = (key: FieldKey, message: string) =>
      context.addIssue({ code: "custom", path: [key], message });

    for (const [name, { label, isRequired }] of Object.entries(IMPORT_FIELDS)) {
      const key = name as FieldKey;
      const index = headers.indexOf(form[key]);
      const owner = owners.get(index);
      if (index === -1 && isRequired) reject(key, "Pilih kolomnya dulu");
      if (owner) reject(key, `Kolom ini sudah dipakai untuk ${owner}`);
      if (index === -1) continue;
      columns[key] = index;
      owners.set(index, label);
    }
    if (columns.price === undefined && columns.lineTotal === undefined) {
      reject("price", "Pilih kolom harga satuan atau total per menu");
    }
    const methods = new Set(columns.method === undefined ? [] : rows.map((row) => row[columns.method!]));
    if ([...methods].filter((text) => text && !findMethod(text)).length > MAX_UNKNOWN_METHODS) {
      reject("method", "Isi kolom ini tidak seperti cara bayar");
    }
    return columns;
  });
}
