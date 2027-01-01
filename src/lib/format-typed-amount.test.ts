import { expect, test } from "vitest";
import formatTypedAmount from "./format-typed-amount";
import parsedAmount from "./parsed-amount";

test("memberi titik ribuan dan membuang selain angka", () => {
  expect(formatTypedAmount("25000").text).toBe("25.000");
  expect(formatTypedAmount("1.2345").text).toBe("12.345");
  expect(formatTypedAmount("Rp 25.000,00").text).toBe("25.000");
  expect(formatTypedAmount("007").text).toBe("7");
  expect(formatTypedAmount("abc").text).toBe("");
});

test("kursor tetap di antara angka yang sama", () => {
  expect(formatTypedAmount("25000")).toEqual({ text: "25.000", caret: 6 });
  expect(formatTypedAmount("19.234", 2)).toEqual({ text: "19.234", caret: 2 });
  expect(formatTypedAmount("1234", 1)).toEqual({ text: "1.234", caret: 1 });
});

test("teks bertitik dibaca sebagai angka utuh", () => {
  expect(parsedAmount.parse("1.250.000")).toBe(1_250_000);
  expect(parsedAmount.parse("")).toBe(0);
});
