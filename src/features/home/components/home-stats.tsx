import StatCard from "@/components/molecules/stat-card";
import type { SalesSummary } from "@/features/sales/types";
import { PPH_FREE_LIMIT } from "@/features/tax/constants";
import formatRupiah from "@/lib/format";
import formatChange from "@/lib/format-change";
import formatCompact from "@/lib/format-compact";

interface HomeStatsProps {
  sales: SalesSummary;
  taxDue: number;
  taxPeriod: string;
}

export default function HomeStats({ sales, taxDue, taxPeriod }: HomeStatsProps) {
  const { today, todayCount, thisMonth, lastMonth, thisYear } = sales;
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      <StatCard
        icon="money"
        label="Jualan hari ini"
        value={formatRupiah(today)}
        note={`${todayCount} transaksi`}
      />
      <StatCard
        icon="clock"
        label="Omzet bulan ini"
        value={formatCompact(thisMonth)}
        note={formatChange(thisMonth, lastMonth)}
      />
      <StatCard
        icon="tax"
        label="Pajak disiapkan"
        value={formatRupiah(taxDue)}
        note={`Untuk ${taxPeriod}`}
      />
      <StatCard
        icon="target"
        label="Omzet tahun ini"
        value={formatCompact(thisYear)}
        note={`Batas pajak ${formatCompact(PPH_FREE_LIMIT)}`}
      />
    </div>
  );
}
