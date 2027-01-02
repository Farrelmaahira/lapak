import { expect, test } from "vitest";
import recentSales from "@/dummy/sales-recent";
import findDuplicates from "./find-duplicates";

const [sale] = recentSales;

test("transaksi kembar dalam 2 menit ditandai, yang lebih lama tidak", () => {
  const near = { ...sale, id: "TRX-A", time: "2026-12-31T20:43:30+07:00" };
  const far = { ...sale, id: "TRX-B", time: "2026-12-31T20:50:00+07:00" };
  const other = { ...near, id: "TRX-C", method: "Tunai" as const };
  expect(findDuplicates([far, other, near, sale])).toEqual([[sale, near]]);
  expect(findDuplicates([{ ...near, isDuplicate: true }, sale])).toEqual([]);
  expect(findDuplicates(recentSales)).toEqual([]);
});
