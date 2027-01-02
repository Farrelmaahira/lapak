import type { ChartDatum } from "@/components/charts/chart-types";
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

export default function countSale(
  { products, sales }: SalesStore,
  sale: Sale,
  times: 1 | -1,
) {
  const date = sale.time.slice(0, 10);
  const month = Number(date.slice(5, 7)) - 1;
  const amount = sale.total * times;

  add(sales.monthly[month], "current", amount);
  add(sales.methods[month], sale.method.toLowerCase(), amount);
  add(sales.methods[month], "total", amount);
  const day = sales.days.find((day) => day.date === date);
  if (day) day.total += amount;
  sales.todayCount += times;

  for (const line of sale.items.split(", ")) {
    const [, qty, name] = line.match(/^(\d+) (.+)$/) ?? [];
    const product = products.find((product) => product.name === name);
    if (product) product.revenue += Number(qty) * product.price * times;
  }
}
