/** Membaca `25000`, `25.000`, `Rp25,000`, dan `25.000,00`. Selain rupiah bulat hasilnya null. */
export default function parseRupiah(text: string): number | null {
  const value = text.replace(/^(rp|idr)\.?/i, "").replace(/\s/g, "");
  const match = value.match(/^(\d{1,3}(?:([.,])\d{3})(?:\2\d{3})*|\d+)(?:([.,])0{1,2})?$/);
  if (!match || (match[2] && match[2] === match[3])) return null;
  return Number(match[1].replace(/\D/g, ""));
}
