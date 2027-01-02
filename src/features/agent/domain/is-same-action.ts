import type { TaskAction } from "../types";

export default function isSameAction(a?: TaskAction, b?: TaskAction) {
  if (!a || !b) return false;
  if (a.kind === "duplicate" && b.kind === a.kind) return a.saleId === b.saleId;
  if (a.kind === "pbjtStatus" && b.kind === a.kind) {
    return a.productId === b.productId && a.isPbjt === b.isPbjt;
  }
  if (a.kind === "tax" && b.kind === a.kind)
    return a.tax === b.tax && a.month === b.month;
  return a.kind === "spt" && b.kind === a.kind && a.year === b.year;
}
