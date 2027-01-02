import { expect, test } from "vitest";
import simulateTax from "./simulate-tax";

const bandung = { rate: 10, freeLimit: 10_000_000 };

test("perkiraan setahun sama dari omzet harian, bulanan, atau tahunan", () => {
  const expected = {
    yearly: 1_200_000_000,
    monthly: 100_000_000,
    taxable: 700_000_000,
    pphFinal: 3_500_000,
    firstDueMonth: 5,
    pbjtMonthly: 10_000_000,
  };
  expect(simulateTax(1_200_000_000, "tahun", bandung)).toEqual(expected);
  expect(simulateTax(100_000_000, "bulan", bandung)).toEqual(expected);
  expect(simulateTax(2_000_000, "hari", bandung)).toMatchObject({
    yearly: 720_000_000,
    pphFinal: 1_100_000,
  });
});

test("pas Rp500 juta belum kena PPh, dan usaha kecil belum kena PBJT", () => {
  expect(simulateTax(500_000_000, "tahun", bandung)).toMatchObject({
    pphFinal: 0,
    firstDueMonth: null,
  });
  expect(simulateTax(50_000_000, "bulan", bandung).firstDueMonth).toBe(10);
  expect(simulateTax(10_000_000, "bulan", bandung).pbjtMonthly).toBe(0);
});
