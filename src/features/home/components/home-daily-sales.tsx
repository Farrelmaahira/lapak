"use client";

import DateRangePicker from "@/components/molecules/date-range-picker";
import DailySalesChart from "@/features/sales/components/daily-sales-chart";
import useSalesRange from "@/features/sales/hooks/use-sales-range";
import type { DailySale } from "@/features/sales/types";

interface HomeDailySalesProps {
  days: DailySale[];
}

export default function HomeDailySales({ days }: HomeDailySalesProps) {
  const { range, limit, setRange } = useSalesRange(days, 1);
  return (
    <DailySalesChart
      days={days}
      range={range}
      filter={<DateRangePicker value={range} limit={limit} onChange={setRange} />}
    />
  );
}
