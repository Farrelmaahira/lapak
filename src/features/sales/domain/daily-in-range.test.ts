import { expect, test } from "vitest";
import isWholeMonths from "@/lib/is-whole-months";
import lastMonths from "@/lib/last-months";
import salesDays from "@/dummy/sales-days";
import monthlySales from "@/dummy/sales-monthly";
import dailyInRange from "./daily-in-range";
import expandDays from "./expand-days";

const days = expandDays(salesDays);

test("jumlah omzet harian sama dengan omzet bulanan", () => {
  const perMonth = Array<number>(12).fill(0);
  for (const { date, total } of days) perMonth[Number(date.slice(5, 7)) - 1] += total;
  expect(days).toHaveLength(365);
  expect(perMonth).toEqual(monthlySales.map(({ current }) => current));
});

test("rentang dalam satu bulan dibandingkan dengan bulan sebelumnya", () => {
  const result = dailyInRange(days, { from: "2026-12-11", to: "2026-12-31" });
  expect(result.data).toHaveLength(21);
  expect(result.data[0]).toEqual({ label: "11", current: 1_505_000, previous: 1_525_000 });
  expect(result.data.at(-1)).toEqual({ label: "31", current: 2_310_000 });
  expect(result.weekends[0]).toEqual({ from: "12", to: "13" });
});

test("Januari dan rentang lintas bulan tidak punya pembanding", () => {
  expect(dailyInRange(days, { from: "2026-01-01", to: "2026-01-31" }).hasPrevious).toBe(false);
  const result = dailyInRange(days, { from: "2026-03-30", to: "2026-04-02" });
  expect(result.data.map(({ label }) => label)).toEqual(["30 Mar", "31 Mar", "1 Apr", "2 Apr"]);
  expect(result).toMatchObject({ hasPrevious: false, weekends: [] });
});

test("pintasan bulan dan pengecekan bulan penuh", () => {
  expect(lastMonths(3, "2026-12-31").from).toBe("2026-10-01");
  expect(lastMonths(12, "2026-12-31").from).toBe("2026-01-01");
  expect(isWholeMonths({ from: "2026-02-01", to: "2026-02-28" })).toBe(true);
  expect(isWholeMonths({ from: "2026-02-01", to: "2026-02-27" })).toBe(false);
});
