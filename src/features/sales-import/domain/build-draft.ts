import sumBy from "@/lib/sum-by";
import type { ImportedSale } from "../schema";
import type { ImportChoices, ImportDraft, RowError, RowText } from "../types";
import productKey from "./product-key";
import readRow from "./read-row";

/** Menyatukan baris menu jadi transaksi. Transaksi yang punya satu baris salah ditolak utuh. */
export default function buildDraft(
  rows: { row: number; text: RowText }[],
  choices: ImportChoices,
  productNames: string[],
): ImportDraft {
  const known = new Set(productNames.map(productKey));
  const sales = new Map<string, ImportedSale>();
  const newProducts: ImportDraft["newProducts"] = [];
  const errors: RowError[] = [];
  const rejected = new Set<string>();

  for (const { row, text } of rows) {
    const result = readRow(text, choices);
    if (typeof result === "string") {
      errors.push({ row, message: result });
      rejected.add(text.receipt);
      continue;
    }
    const { line, price, ...sale } = result;
    const key = `${sale.date} ${sale.receipt}`;
    const current = sales.get(key);
    if (!current) sales.set(key, { ...sale, lines: [line] });
    else if (current.method === sale.method) current.lines.push(line);
    else {
      errors.push({ row, message: "Cara bayarnya beda dengan menu lain di transaksi ini" });
      rejected.add(text.receipt);
    }
    if (known.has(productKey(line.name))) continue;
    known.add(productKey(line.name));
    newProducts.push({ name: line.name, price });
  }

  const accepted = [...sales.values()].filter(({ receipt }) => !rejected.has(receipt));
  const sold = new Set(accepted.flatMap(({ lines }) => lines.map(({ name }) => productKey(name))));
  return {
    sales: accepted,
    newProducts: newProducts.filter(({ name }) => sold.has(productKey(name))),
    errors,
    total: sumBy(accepted, ({ lines }) => sumBy(lines, ({ total }) => total)),
  };
}
