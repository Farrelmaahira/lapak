import { expect, test } from "vitest";
import hitungTotal from "./hitung-total";

test("total adalah jumlah harga dikali banyaknya", () => {
  expect(hitungTotal([])).toBe(0);
  expect(
    hitungTotal([
      { price: 32_000, qty: 3 },
      { price: 16_000, qty: 3 },
    ]),
  ).toBe(144_000);
});
