import type { Sale } from "@/features/sales/schema";
import type { ImportedLine, ImportedSale, NewProduct } from "./schema";

export type FieldKey =
  | "date"
  | "time"
  | "receipt"
  | "product"
  | "qty"
  | "price"
  | "lineTotal"
  | "discount"
  | "method";

export interface ImportField {
  label: string;
  isRequired: boolean;
  /** Nama kolom yang umum dipakai, huruf kecil tanpa tanda baca. */
  aliases: string[];
}

/** Isinya nomor urut kolom di file, mulai dari 0. */
export type ColumnMap = Partial<Record<FieldKey, number>>;

export type DateOrder = "dmy" | "mdy";

export interface CsvFile {
  name: string;
  headers: string[];
  /** Semua baris setelah judul kolom. */
  rows: string[][];
  /** Nomor baris pertama data di file, seperti yang terlihat di Excel. */
  firstRow: number;
  columns: ColumnMap;
}

/** Hal yang tidak bisa dipastikan dari file, jadi dipilih pemilik. */
export interface ImportChoices {
  dateOrder: DateOrder;
  methods: Partial<Record<string, Sale["method"]>>;
}

export type RowText = Record<FieldKey, string>;

export interface ImportRow extends Omit<ImportedSale, "lines"> {
  line: ImportedLine;
  price: number;
}

export interface RowError {
  row: number;
  message: string;
}

export interface ImportDraft {
  sales: ImportedSale[];
  newProducts: Omit<NewProduct, "isPbjt">[];
  errors: RowError[];
  total: number;
}

export interface ImportResult {
  saved: number;
  skipped: number;
}
