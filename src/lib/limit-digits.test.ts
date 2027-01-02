import { expect, test } from "vitest";
import limitDigits from "./limit-digits";

test("membuang selain angka sebelum memotong kelebihan", () => {
  expect(limitDigits("12121212121212", 13).text).toBe("1212121212121");
  expect(limitDigits("12.345.678.9-012.3456", 16).text).toBe("1234567890123456");
  expect(limitDigits("abc", 13)).toEqual({ text: "", caret: 0 });
});

test("kursor tetap setelah angka yang sama", () => {
  expect(limitDigits("12a34", 13, 3)).toEqual({ text: "1234", caret: 2 });
});
