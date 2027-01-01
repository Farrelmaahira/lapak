import type { ChartDatum } from "@/components/charts/chart-types";
import MultiLineChart from "@/components/charts/multi-line-chart";
import SectionCard from "@/components/molecules/section-card";

const SERIES = [
  { key: "limit", label: "Batas bebas PPh Final", color: "var(--chart-2)" },
  { key: "omzet", label: "Omzet terkumpul", color: "var(--chart-1)" },
];

interface CumulativeOmzetChartProps {
  data: ChartDatum[];
}

export default function CumulativeOmzetChart({ data }: CumulativeOmzetChartProps) {
  return (
    <SectionCard
      title="Omzet terkumpul tahun ini"
      description="PPh Final mulai dihitung setelah garis omzet melewati batas"
    >
      <MultiLineChart data={data} series={SERIES} />
    </SectionCard>
  );
}
