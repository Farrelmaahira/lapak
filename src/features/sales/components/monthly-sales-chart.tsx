import type { ChartDatum } from "@/components/charts/chart-types";
import GroupedBarChart from "@/components/charts/grouped-bar-chart";
import SectionCard from "@/components/molecules/section-card";

interface MonthlySalesChartProps {
  data: ChartDatum[];
  year: number;
}

export default function MonthlySalesChart({ data, year }: MonthlySalesChartProps) {
  const series = [
    { key: "previous", label: String(year - 1), color: "var(--chart-2)" },
    { key: "current", label: String(year), color: "var(--chart-1)" },
  ];
  return (
    <SectionCard title="Rekap bulanan" description="Omzet per bulan dibanding tahun lalu">
      <GroupedBarChart data={data} series={series} />
    </SectionCard>
  );
}
