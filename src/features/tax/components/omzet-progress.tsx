import LimitBars from "@/components/charts/limit-bars";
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
  const percent = (value: number) => `${Math.round((value / limit) * 100)}%`;
  const readings = [
    {
      key: "current",
      label: String(year),
      color: "var(--chart-1)",
      value: current,
    },
    {
      key: "previous",
      label: String(year - 1),
      color: "var(--chart-2)",
      value: previous,
    },
  ].map((reading) => ({
    ...reading,
    display: `${formatCompact(reading.value)} (${percent(reading.value)})`,
  }));
  return (
    <SectionCard title={title} description={description}>
      <p className="mb-6 flex flex-wrap items-baseline gap-x-3">
        <span className="text-4xl font-semibold tabular-nums sm:text-5xl">
          {percent(current)}
        </span>
        <span className="text-muted-foreground">
          {current > limit ? "Sudah lewat" : "Sisa"}{" "}
          {formatCompact(Math.abs(limit - current))}
        </span>
      </p>
      <LimitBars
        readings={readings}
        limit={limit}
        limitLabel={`Batas ${formatCompact(limit)}`}
      />
    </SectionCard>
  );
}
