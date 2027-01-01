const percent = new Intl.NumberFormat("id-ID", {
  style: "percent",
  maximumFractionDigits: 1,
  signDisplay: "always",
});

export default function formatChange(current: number, previous: number) {
  if (previous === 0) return "Bulan lalu belum ada jualan";
  return `${percent.format(current / previous - 1)} dari bulan lalu`;
}
