import percentOf from "@/lib/percent-of";

interface PbjtInput {
  omzet: number;
  omzetPbjt: number;
  rate: number;
  freeLimit?: number;
}

export default function pbjt({
  omzet,
  omzetPbjt,
  rate,
  freeLimit = 0,
}: PbjtInput) {
  const isFree = omzet <= freeLimit;
  return { isFree, amount: isFree ? 0 : percentOf(omzetPbjt, rate) };
}
