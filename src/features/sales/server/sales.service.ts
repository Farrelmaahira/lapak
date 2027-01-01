import methods from "@/dummy/sales-methods";
import monthly from "@/dummy/sales-monthly";
import recent from "@/dummy/sales-recent";
import salesDays from "@/dummy/sales-days";
import todayCount from "@/dummy/sales-today";
import year from "@/dummy/year";
import expandDays from "../domain/expand-days";
import summarizeSales from "../domain/summarize-sales";
import type { SalesData } from "../types";

export default async function getSales(): Promise<SalesData> {
  const days = expandDays(salesDays);
  return {
    year,
    summary: summarizeSales({ days, monthly, todayCount }),
    days,
    monthly,
    methods,
    recent,
  };
}
