import { expect, test } from "vitest";
import percentOf from "./percent-of";

test("persen dibulatkan ke rupiah terdekat tanpa salah pecahan", () => {
  expect(percentOf(57_910_000, 0.5)).toBe(289_550);
  expect(percentOf(45_700_000, 10)).toBe(4_570_000);
  expect(percentOf(1_000, 8.3)).toBe(83);
  expect(percentOf(199, 0.5)).toBe(1);
  expect(percentOf(99, 0.5)).toBe(0);
});
