import TrendAreaChart from "@/components/charts/trend-area-chart";
import SectionCard from "@/components/molecules/section-card";
import type { DateRange } from "@/lib/date-range";
import dailyInRange from "../domain/daily-in-range";
import type { DailySale } from "../types";

const monthName = new Intl.DateTimeFormat("id-ID", { month: "long", timeZone: "UTC" });

interface DailySalesChartProps {
  days: DailySale[];
  range: DateRange;
  filter?: React.ReactNode;
}

export default function DailySalesChart({ days, range, filter }: DailySalesChartProps) {
  const { data, weekends, isOneMonth, hasPrevious } = dailyInRange(days, range);
  const month = new Date(range.from);
  const lastMonth = new Date(Date.UTC(month.getUTCFullYear(), month.getUTCMonth() - 1, 1));
  const label = monthName.format(month);
  const current = {
    key: "current",
    label: isOneMonth ? label : "Omzet",
    color: "var(--chart-1)",
  };
  const previous = {
    key: "previous",
    label: monthName.format(lastMonth),
    color: "var(--chart-2)",
  };
  return (
    <SectionCard
      title="Omzet harian"
      action={filter}
      isActionWide
      description={
        weekends.length > 0
          ? `Latar abu-abu menandai akhir pekan di bulan ${label}`
          : "Omzet tiap tanggal yang dipilih"
      }
    >
      <TrendAreaChart
        data={data}
        series={hasPrevious ? [previous, current] : [current]}
        shaded={weekends}
      />
    </SectionCard>
  );
}
