const TIME =
  /(?:^|[\sT,])(\d{1,2})[:.]([0-5]\d)(?:[:.]\d{2}(?:\.\d+)?)?\s*(?:([ap])\.?m\.?)?\s*(?:wib|wita|wit|[+-]\d{2}:?\d{2})?$/i;

/** Mengambil jam dari `19:05`, `19.05.30`, `7:05 PM`, atau bagian belakang tanggal. Hasilnya HH:mm. */
export default function parseTime(text: string): string | null {
  const match = text.match(TIME);
  if (!match) return null;
  const [, hourText, minute, half] = match;
  let hour = Number(hourText);
  if (half) hour = (hour % 12) + (half.toLowerCase() === "p" ? 12 : 0);
  return hour < 24 ? `${String(hour).padStart(2, "0")}:${minute}` : null;
}
