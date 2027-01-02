import { importedSaleSchema } from "../schema";
import type { ImportChoices, ImportRow, RowText } from "../types";
import findMethod from "./find-method";
import parseDate from "./parse-date";
import parseQty from "./parse-qty";
import parseRupiah from "./parse-rupiah";
import parseTime from "./parse-time";

/** Hasilnya teks kalau barisnya tidak bisa dipakai. Teks itu yang dibaca pemilik. */
export default function readRow(text: RowText, choices: ImportChoices): ImportRow | string {
  const qty = parseQty(text.qty);
  const price = parseRupiah(text.price);
  const gross = text.lineTotal ? parseRupiah(text.lineTotal) : price !== null && qty && price * qty;
  const discount = text.discount ? parseRupiah(text.discount.replace(/^-/, "")) : 0;
  if (!qty) return `Jumlah "${text.qty}" tidak terbaca`;
  if (typeof gross !== "number") return `Harga "${text.lineTotal || text.price}" tidak terbaca`;
  if (discount === null) return `Diskon "${text.discount}" tidak terbaca`;
  if (discount > gross) return "Diskonnya lebih besar dari harga";
  if (!text.method) return "Cara bayarnya kosong";

  const result = importedSaleSchema.safeParse({
    receipt: text.receipt,
    date: parseDate(text.date, choices.dateOrder),
    time: text.time ? (parseTime(text.time) ?? text.time) : parseTime(text.date),
    method: findMethod(text.method) ?? choices.methods[text.method],
    lines: [{ name: text.product, qty, total: gross - discount }],
  });
  if (!result.success) return result.error.issues[0].message;
  const { lines, ...sale } = result.data;
  return { ...sale, line: lines[0], price: Math.round(gross / qty) };
}
