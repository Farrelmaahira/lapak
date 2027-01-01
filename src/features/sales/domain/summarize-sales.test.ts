import { expect, test } from "vitest";
import salesDays from "@/dummy/sales-days";
import monthlySales from "@/dummy/sales-monthly";
import expandDays from "./expand-days";
import summarizeSales from "./summarize-sales";

test("ringkasan diambil dari hari dan bulan terakhir", () => {
  const days = expandDays(salesDays);
  expect(summarizeSales({ days, monthly: monthlySales, todayCount: 47 })).toEqual({
    today: 2_310_000,
    todayCount: 47,
    thisMonth: 58_410_000,
    lastMonth: 54_900_000,
    thisYear: 557_910_000,
  });
});
