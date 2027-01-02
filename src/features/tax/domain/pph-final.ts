import percentOf from "@/lib/percent-of";
import { PPH_FREE_LIMIT, PPH_RATE } from "../constants";

export default function pphFinal(omzetBefore: number, omzet: number) {
  const freeLeft = Math.max(0, PPH_FREE_LIMIT - omzetBefore);
  const taxable = Math.max(0, omzet - freeLeft);
  return { taxable, amount: percentOf(taxable, PPH_RATE) };
}
