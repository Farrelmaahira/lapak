"use client";

import { useState } from "react";
import DateRangePicker from "@/components/molecules/date-range-picker";
import DailySalesChart from "@/features/sales/components/daily-sales-chart";
import type { DailySale } from "@/features/sales/types";
import lastMonths from "@/lib/last-months";

interface HomeDailySalesProps {
  days: DailySale[];
}

export default function HomeDailySales({ days }: HomeDailySalesProps) {
  const limit = { from: days[0].date, to: days[days.length - 1].date };
  const [range, setRange] = useState(() => lastMonths(1, limit.to));
  return (
    <DailySalesChart
      days={days}
      range={range}
      filter={<DateRangePicker value={range} limit={limit} onChange={setRange} />}
    />
  );
}
