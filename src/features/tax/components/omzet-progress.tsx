import GaugeChart from "@/components/charts/gauge-chart";
import SectionCard from "@/components/molecules/section-card";
import formatCompact from "@/lib/format-compact";

interface OmzetProgressProps {
  title: string;
  description: string;
  limit: number;
  year: number;
  current: number;
  previous: number;
}

export default function OmzetProgress({
  title,
  description,
  limit,
  year,
  current,
  previous,
}: OmzetProgressProps) {
  const percent = (value: number) => (value / limit) * 100;
  const readings = [
    {
      key: "previous",
      label: String(year - 1),
      color: "var(--chart-2)",
      amount: previous,
    },
    { key: "current", label: String(year), color: "var(--chart-1)", amount: current },
  ].map(({ amount, ...series }) => ({
    ...series,
    value: percent(amount),
    display: `${formatCompact(amount)} (${Math.round(percent(amount))}%)`,
  }));
  return (
    <SectionCard title={title} description={description}>
      <GaugeChart readings={readings} center={`${Math.round(percent(current))}%`} />
    </SectionCard>
  );
}
