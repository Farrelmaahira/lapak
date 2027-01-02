import { z } from "zod";
import { PAYMENT_METHODS } from "@/features/sales/schema";
import textSchema from "@/lib/text-schema";
import today from "@/lib/today";

export const MAX_FILE_BYTES = 2_000_000;
export const MAX_SALES = 5_000;
/** Vercel menolak kiriman di atas 4,5 MB. */
export const MAX_BODY_BYTES = 4_000_000;

const MAX_RUPIAH = 1_000_000_000;
const rupiah = z
  .number("Harga harus angka")
  .int("Harga harus rupiah bulat")
  .min(0, "Harga tidak boleh minus")
  .max(MAX_RUPIAH, "Harga maksimal Rp 1 miliar");

const productName = textSchema("Nama menu", 1, 80);

export const importedLineSchema = z.strictObject({
  name: productName,
  qty: z
    .number("Jumlah harus angka")
    .int("Jumlah harus bulat")
    .min(1, "Jumlah minimal 1")
    .max(1_000, "Jumlah maksimal 1.000"),
  /** Setelah diskon. */
  total: rupiah,
});

export const importedSaleSchema = z.strictObject({
  receipt: textSchema("Nomor transaksi", 1, 60),
  date: z.iso
    .date("Tanggal tidak terbaca")
    .refine((date) => date >= "2020-01-01", "Tanggalnya terlalu lama")
    .refine((date) => date <= today(), "Tanggalnya belum terjadi"),
  time: z
    .string()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Jam tidak terbaca")
    .nullable(),
  method: z.enum(PAYMENT_METHODS, "Cara bayar tidak dikenal"),
  lines: z.array(importedLineSchema).min(1).max(200, "Satu transaksi maksimal 200 menu"),
});

const newProductSchema = z.strictObject({
  name: productName,
  price: rupiah,
  isPbjt: z.boolean(),
});

export const importSchema = z.strictObject({
  sales: z
    .array(importedSaleSchema)
    .min(1, "Tidak ada transaksi yang bisa disimpan")
    .max(MAX_SALES, "Maksimal 5.000 transaksi sekali impor. Bagi filenya per bulan"),
  newProducts: z.array(newProductSchema).max(500, "Menu barunya terlalu banyak"),
});

export type ImportedLine = z.output<typeof importedLineSchema>;
export type ImportedSale = z.output<typeof importedSaleSchema>;
export type NewProduct = z.output<typeof newProductSchema>;
export type ImportInput = z.output<typeof importSchema>;
