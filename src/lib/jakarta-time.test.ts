import { expect, test } from "vitest";
import jakartaTime from "./jakarta-time";

test("tanggalnya ikut Jakarta, bukan UTC", () => {
  expect(jakartaTime(new Date("2026-12-31T18:05:09Z"))).toBe("2027-01-01T01:05:09+07:00");
});
