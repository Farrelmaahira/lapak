import type { ChartDatum } from "@/components/charts/chart-types";
import type { Sale } from "./schema";

export interface SalesSummary {
  today: number;
  todayCount: number;
  thisMonth: number;
  lastMonth: number;
  thisYear: number;
}

export interface DailySale {
  date: string;
  total: number;
}

export interface SalesRecords {
  days: DailySale[];
  monthly: ChartDatum[];
  methods: ChartDatum[];
  recent: Sale[];
  todayCount: number;
}

export interface SalesData extends Omit<SalesRecords, "todayCount"> {
  year: number;
  summary: SalesSummary;
}
