/** Membaca `2`, `2.0`, dan `2,00`. `1.000` ditolak karena bisa berarti satu atau seribu. */
export default function parseQty(text: string): number | null {
  const match = text.trim().match(/^(\d{1,4})(?:[.,]0{1,2})?$/);
  return match && Number(match[1]);
}
