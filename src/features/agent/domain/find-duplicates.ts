import type { Sale } from "@/features/sales/schema";

const WINDOW_MS = 2 * 60 * 1000;

export default function findDuplicates(sales: Sale[]): [Sale, Sale][] {
  const sorted = sales
    .filter(({ isDuplicate, isDateOnly }) => !isDuplicate && !isDateOnly)
    .toSorted((a, b) => Date.parse(a.time) - Date.parse(b.time));
  return sorted.flatMap((sale, index): [Sale, Sale][] => {
    const twin = sorted
      .slice(index + 1)
      .find(
        ({ items, method, total }) =>
          items === sale.items &&
          method === sale.method &&
          total === sale.total,
      );
    const isClose =
      twin && Date.parse(twin.time) - Date.parse(sale.time) <= WINDOW_MS;
    return isClose ? [[sale, twin]] : [];
  });
}
