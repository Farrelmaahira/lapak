export default function percentOf(amount: number, rate: number) {
  return Math.round(Math.round(amount * rate * 100) / 10_000);
}
