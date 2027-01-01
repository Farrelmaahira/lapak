import StatCard from "@/components/molecules/stat-card";
import formatRupiah from "@/lib/format";
import formatChange from "@/lib/format-change";
import formatCompact from "@/lib/format-compact";
import type { SalesSummary } from "../types";

interface SalesStatsProps {
  summary: SalesSummary;
  year: number;
}

export default function SalesStats({ summary, year }: SalesStatsProps) {
  const { today, todayCount, thisMonth, lastMonth, thisYear } = summary;
  return (
    <div className="grid gap-6 md:grid-cols-3">
      <StatCard
        icon="money"
        label="Hari ini"
        value={formatRupiah(today)}
        note={`${todayCount} transaksi`}
      />
      <StatCard
        icon="clock"
        label="Bulan ini"
        value={formatCompact(thisMonth)}
        note={formatChange(thisMonth, lastMonth)}
      />
      <StatCard
        icon="target"
        label="Tahun ini"
        value={formatCompact(thisYear)}
        note={`Sejak Januari ${year}`}
      />
    </div>
  );
}
