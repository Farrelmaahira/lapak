/** Spasi ganda dan baris baru jadi satu spasi, karakter kontrol dibuang. */
export default function cleanText(value: string) {
  return value.replace(/\s/g, " ").replace(/\p{Cc}/gu, "").replace(/ +/g, " ").trim();
}
