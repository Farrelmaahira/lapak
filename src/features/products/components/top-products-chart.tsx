import HorizontalBarChart from "@/components/charts/horizontal-bar-chart";
import SectionCard from "@/components/molecules/section-card";
import type { Product } from "../schema";
import ProductEmpty from "./product-empty";

const SERIES = [
  { key: "previous", label: "Bulan lalu", color: "var(--chart-2)" },
  { key: "current", label: "Bulan ini", color: "var(--chart-1)" },
];

const TOP = 5;

interface TopProductsChartProps {
  products: Product[];
}

export default function TopProductsChart({ products }: TopProductsChartProps) {
  if (products.length === 0) return <ProductEmpty />;
  const data = products
    .toSorted((a, b) => b.revenue - a.revenue)
    .slice(0, TOP)
    .map(({ name, revenue, previousRevenue }) => ({
      label: name,
      previous: previousRevenue,
      current: revenue,
    }));
  return (
    <SectionCard
      title="Paling laku"
      description={`${TOP} dagangan dengan omzet terbesar`}
    >
      <HorizontalBarChart data={data} series={SERIES} />
    </SectionCard>
  );
}
