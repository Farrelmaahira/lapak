/** `Kopi  Susu` dan `kopi susu` dianggap menu yang sama. */
export default function productKey(name: string) {
  return name.trim().replace(/\s+/g, " ").toLowerCase();
}
