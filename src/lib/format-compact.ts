const compact = new Intl.NumberFormat("id-ID", { notation: "compact", maximumFractionDigits: 1 });

export default function formatCompact(value: number) {
  return `Rp ${compact.format(value)}`;
}
