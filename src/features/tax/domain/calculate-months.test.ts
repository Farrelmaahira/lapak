import { expect, test } from "vitest";
import business from "@/dummy/business";
import products from "@/dummy/products";
import recorded from "@/dummy/tax-months";
import { MONTHS } from "@/lib/months";
import buildTaxMonths from "../server/build-tax-months";
import calculateMonths from "./calculate-months";
import pbjt from "./pbjt";
import pbjtBill from "./pbjt-bill";
import pphFinal from "./pph-final";

test("PPh Final hanya dari kelebihan di atas Rp 500 juta", () => {
  expect(pphFinal(0, 500_000_000).amount).toBe(0);
  expect(pphFinal(0, 500_100_000).amount).toBe(500);
  expect(pphFinal(499_500_000, 58_410_000)).toEqual({
    taxable: 57_910_000,
    amount: 289_550,
  });
  expect(pphFinal(600_000_000, 10_000_000).amount).toBe(50_000);
});

test("PBJT bebas sampai batas kota, kena penuh setelah lewat", () => {
  const rule = { omzetPbjt: 8_000_000, rate: 10, freeLimit: 10_000_000 };
  expect(pbjt({ omzet: 10_000_000, ...rule })).toEqual({
    isFree: true,
    amount: 0,
  });
  expect(pbjt({ omzet: 10_000_001, ...rule })).toEqual({
    isFree: false,
    amount: 800_000,
  });
});

test("kota yang batas bebasnya belum tercatat diberi peringatan", () => {
  const reasonIn = (city: string) => {
    const month = buildTaxMonths(products, { ...business, city }).at(-1);
    return month && pbjtBill(month, 2026).reason;
  };
  expect(reasonIn("Kota Surabaya")).toContain("belum tercatat");
  expect(reasonIn("Kota Bandung")).not.toContain("belum tercatat");
});

test("hitungan Kedai Senja sama dengan catatan contohnya", () => {
  const months = buildTaxMonths(products, business);
  expect(
    months.map(({ month, omzet, pbjt, pphFinal }) => ({
      month,
      omzet,
      pbjt,
      pphFinal,
    })),
  ).toEqual(recorded);
});

test("tanda PBJT dagangan mengubah PBJT bulan berjalan saja", () => {
  const changed = products.map((item) =>
    item.id === "PRD-3" ? { ...item, isPbjt: true } : item,
  );
  const months = buildTaxMonths(changed, business);
  expect(months.at(-1)?.pbjt).toBe(5_301_000);
  expect(months.at(-2)?.pbjt).toBe(4_282_000);
});

test("sama dengan contoh resmi Tuan R di penjelasan Pasal 60 PP 55/2022", () => {
  const million = [70, 130, 80, 120, 100, 120, 80, 80, 60, 140, 100, 120];
  const sales = MONTHS.map((month, index) => ({
    month,
    omzet: million[index] * 1_000_000,
    omzetPbjt: 0,
  }));
  const months = calculateMonths(sales, { rate: 10, freeLimit: 0 });
  expect(months.map(({ pphFinal }) => pphFinal / 1_000)).toEqual([
    0, 0, 0, 0, 0, 600, 400, 400, 300, 700, 500, 600,
  ]);
});
