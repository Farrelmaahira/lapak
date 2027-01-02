import { expect, test } from "vitest";
import taxMonths from "@/dummy/tax-months";
import { PPH_FREE_LIMIT } from "../constants";
import accumulateOmzet from "./accumulate-omzet";

test("omzet menumpuk dari Januari dan lewat batas di Desember", () => {
  const result = accumulateOmzet(taxMonths, PPH_FREE_LIMIT);
  expect(result[0]).toEqual({
    label: "Jan",
    limit: 500_000_000,
    omzet: 38_200_000,
  });
  expect(result[10].omzet).toBe(499_500_000);
  expect(result[11].omzet).toBe(557_910_000);
});
