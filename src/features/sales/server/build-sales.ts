import year from "@/dummy/year";
import summarizeSales from "../domain/summarize-sales";
import type { SalesData, SalesRecords } from "../types";

export default function buildSales(records: SalesRecords): SalesData {
  const { days, monthly, methods, recent } = records;
  return {
    year,
    summary: summarizeSales(records),
    days,
    monthly,
    methods,
    recent,
  };
}
