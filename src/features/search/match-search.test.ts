import { expect, test } from "vitest";
import matchSearch from "./match-search";

test("mencocokkan tiap kata tanpa peduli huruf besar dan urutan", () => {
  expect(matchSearch("Kopi Susu Senja PRD-1", "susu KOPI")).toBe(1);
  expect(matchSearch("Jualan", "kasir", ["Semua transaksi dari kasir"])).toBe(1);
  expect(matchSearch("Nasi Goreng PRD-2", "kopi")).toBe(0);
});
