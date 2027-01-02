import getBusiness from "@/features/business/server/business.service";
import getProducts from "@/features/products/server/products.service";
import getSales from "@/features/sales/server/sales.service";
import type { TaxMonth } from "../types";
import buildTaxMonths from "./build-tax-months";

export default async function getTaxMonths(): Promise<TaxMonth[]> {
  const [products, business, { summary }] = await Promise.all([
    getProducts(),
    getBusiness(),
    getSales(),
  ]);
  return buildTaxMonths(products, business, summary.thisMonth);
}
