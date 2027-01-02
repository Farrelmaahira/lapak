/** Waktu sekarang di Jakarta, misalnya 2027-01-02T19:30:00+07:00. */
export default function jakartaTime(date = new Date()) {
  const local = date.toLocaleString("sv-SE", { timeZone: "Asia/Jakarta" });
  return `${local.replace(" ", "T")}+07:00`;
}
