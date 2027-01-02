import sumBy from "@/lib/sum-by";

interface PricedLine {
  price: number;
  qty: number;
}

export default function hitungTotal(lines: PricedLine[]) {
  return sumBy(lines, ({ price, qty }) => price * qty);
}
