import type { ChartDatum } from "@/components/charts/chart-types";
import year from "@/dummy/year";
import type { Product } from "@/features/products/schema";
import type { Sale } from "@/features/sales/schema";
import type { SalesRecords } from "@/features/sales/types";

interface SalesStore {
  products: Product[];
  sales: SalesRecords;
}

const add = (row: ChartDatum, key: string, amount: number) => {
  row[key] = Number(row[key]) + amount;
};

// Transaksi contoh hanya punya teks "2 Kopi Susu, 1 Roti", jadi dicocokkan lewat nama.
const linesOf = (sale: Sale, products: Product[]) =>
  sale.lines ??
  sale.items.split(", ").flatMap((line) => {
    const [, qty, name] = line.match(/^(\d+) (.+)$/) ?? [];
    const product = products.find((product) => product.name === name);
    return product ? [{ productId: product.id, total: Number(qty) * product.price }] : [];
  });

export default function countSale(
  { products, sales }: SalesStore,
  sale: Sale,
  times: 1 | -1,
) {
  const date = sale.time.slice(0, 10);
  // shortcut: rekap contoh hanya berisi tahun ini, transaksi tahun lain cuma masuk daftar. Hitung dari tabel Sale kalau sudah ada.
  if (Number(date.slice(0, 4)) !== year) return;
  const month = Number(date.slice(5, 7)) - 1;
  const amount = sale.total * times;

  add(sales.monthly[month], "current", amount);
  add(sales.methods[month], sale.method.toLowerCase(), amount);
  add(sales.methods[month], "total", amount);
  const day = sales.days.find((day) => day.date === date);
  if (day) day.total += amount;
  if (day && day === sales.days.at(-1)) sales.todayCount += times;

  // Omzet per dagangan hanya untuk bulan terakhir, dan jadi dasar PBJT bulan itu.
  if (month !== sales.monthly.length - 1) return;
  for (const { productId, total } of linesOf(sale, products)) {
    const product = products.find(({ id }) => id === productId);
    if (product) product.revenue += total * times;
  }
}
