"use client";

import { useState } from "react";
import Tabs from "@/components/ui/tabs/tabs";
import TabsContent from "@/components/ui/tabs/tabs-content";
import TabsList from "@/components/ui/tabs/tabs-list";
import TabsTrigger from "@/components/ui/tabs/tabs-trigger";
import isWholeMonths from "@/lib/is-whole-months";
import lastMonths from "@/lib/last-months";
import { KINDS } from "../options";
import ReportCharts, { type ReportData } from "./report-charts";
import ReportFilters from "./report-filters";

interface ReportViewProps {
  data: ReportData;
}

export default function ReportView({ data }: ReportViewProps) {
  const { days } = data.sales;
  const limit = { from: days[0].date, to: days[days.length - 1].date };
  const [range, setRange] = useState(() => lastMonths(6, limit.to));
  return (
    <Tabs defaultValue="all" className="gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <TabsList>
          {KINDS.map(({ value, label }) => (
            <TabsTrigger key={value} value={value} className="max-sm:px-2.5">
              {label}
            </TabsTrigger>
          ))}
        </TabsList>
        <ReportFilters range={range} limit={limit} onChange={setRange} />
      </div>
      {!isWholeMonths(range) && (
        <p className="text-sm text-muted-foreground">
          Grafik per bulan tetap menghitung bulan penuh.
        </p>
      )}
      {KINDS.map(({ value }) => (
        <TabsContent key={value} value={value}>
          <ReportCharts kind={value} range={range} {...data} />
        </TabsContent>
      ))}
    </Tabs>
  );
}
