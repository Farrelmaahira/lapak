import recorded from "@/dummy/tax-months";
import type { Business } from "@/features/business/types";
import type { Product } from "@/features/products/schema";
import sumBy from "@/lib/sum-by";
import { PBJT_FREE_LIMITS } from "../constants";
import calculateMonths from "../domain/calculate-months";

const LAST = recorded.length - 1;

export default function buildTaxMonths(
  products: Product[],
  business: Business,
  omzetThisMonth = recorded[LAST].omzet,
) {
  const pbjtThisMonth = sumBy(
    products.filter(({ isPbjt }) => isPbjt),
    ({ revenue }) => revenue,
  );
  const sales = recorded.map(({ month, omzet, pbjt }, index) =>
    index === LAST
      ? { month, omzet: omzetThisMonth, omzetPbjt: pbjtThisMonth }
      : { month, omzet, omzetPbjt: pbjt * 10 },
  );
  return calculateMonths(sales, {
    rate: business.pbjtRate,
    freeLimit: PBJT_FREE_LIMITS[business.city],
  });
}
