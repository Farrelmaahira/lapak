import type { Sale } from "@/features/sales/schema";

const KNOWN: [Sale["method"], RegExp][] = [
  ["QRIS", /\b(qris|gopay|go-pay|ovo|dana|shopee ?pay|link ?aja)\b/i],
  ["Tunai", /\b(tunai|cash|kas)\b/i],
  ["Transfer", /\b(transfer|tf)\b/i],
];

/** null kalau namanya tidak dikenal atau berisi dua cara bayar. Pemilik yang memilih. */
export default function findMethod(text: string): Sale["method"] | null {
  const found = KNOWN.filter(([, pattern]) => pattern.test(text));
  return found.length === 1 ? found[0][0] : null;
}
