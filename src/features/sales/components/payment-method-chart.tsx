import type { ChartDatum } from "@/components/charts/chart-types";
import StackedAreaChart from "@/components/charts/stacked-area-chart";
import SectionCard from "@/components/molecules/section-card";

const SERIES = [
  { key: "qris", label: "QRIS", color: "var(--chart-1)" },
  { key: "tunai", label: "Tunai", color: "var(--chart-4)" },
  { key: "transfer", label: "Transfer", color: "var(--chart-2)" },
];

const TOTAL = { key: "total", label: "Total", color: "var(--foreground)" };

interface PaymentMethodChartProps {
  data: ChartDatum[];
}

export default function PaymentMethodChart({ data }: PaymentMethodChartProps) {
  return (
    <SectionCard title="Cara bayar" description="Omzet per bulan menurut cara pelanggan membayar">
      <StackedAreaChart data={data} series={SERIES} total={TOTAL} />
    </SectionCard>
  );
}
