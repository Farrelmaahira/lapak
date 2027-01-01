/** Tanggal hari ini di Jakarta, dalam bentuk YYYY-MM-DD. */
export default function today() {
  return new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Jakarta" });
}
