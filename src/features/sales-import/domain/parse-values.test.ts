import { expect, test } from "vitest";
import findDateOrder from "./find-date-order";
import findMethod from "./find-method";
import parseCsv from "./parse-csv";
import parseDate from "./parse-date";
import parseQty from "./parse-qty";
import parseRupiah from "./parse-rupiah";
import parseTime from "./parse-time";

test("rupiah", () => {
  for (const text of ["25000", "25.000", "Rp25,000", "Rp 25.000,00", "25,000.00", "25000.00", "IDR 25000"])
    expect(parseRupiah(text), text).toBe(25_000);
  expect(parseRupiah("1.250.000")).toBe(1_250_000);
  expect(parseRupiah("0")).toBe(0);
  for (const text of ["", "-5000", "(5.000)", "22727.27", "25.00.000", "1,250.000", "gratis"])
    expect(parseRupiah(text), text).toBeNull();
});

test("jumlah yang bisa dibaca dua arah ditolak", () => {
  expect(["2", "2.0", "2,00", "1000"].map(parseQty)).toEqual([2, 2, 2, 1000]);
  expect(["1.000", "1,5", "-1", "", "dua"].map(parseQty)).toEqual([null, null, null, null, null]);
});

test("tanggal", () => {
  for (const text of ["2027-01-02", "2027/1/2 19:05", "02/01/2027", "2-1-27", "02.01.2027 08:00", "2 Jan 2027", "02 Januari 2027"])
    expect(parseDate(text, "dmy"), text).toBe("2027-01-02");
  expect(parseDate("01/02/2027", "mdy")).toBe("2027-01-02");
  expect(parseDate("17 Agustus 2026", "dmy")).toBe("2026-08-17");
  for (const text of ["31/02/2026", "13/13/2026", "2026-12-31T17:30:00Z", "1 Foo 2026", ""])
    expect(parseDate(text, "dmy"), text).toBeNull();
});

test("urutan hari dan bulan ditebak dari seluruh file", () => {
  expect(findDateOrder(["02/01/2026", "31/01/2026"])).toBe("dmy");
  expect(findDateOrder(["01/02/2026", "01/31/2026"])).toBe("mdy");
  expect(findDateOrder(["2026-01-02", "2 Jan 2026", "03/03/2026"])).toBe("dmy");
  expect(findDateOrder(["02/01/2026"])).toBeNull();
});

test("jam", () => {
  expect(parseTime("19:05")).toBe("19:05");
  expect(parseTime("31/12/2026 7.05.30")).toBe("07:05");
  expect(parseTime("2026-12-31T19:05:00+07:00")).toBe("19:05");
  expect(parseTime("7:05 PM")).toBe("19:05");
  expect(parseTime("12:05 am")).toBe("00:05");
  for (const text of ["", "02.01.2027", "2026-12-31", "25:00"]) expect(parseTime(text), text).toBeNull();
});

test("cara bayar", () => {
  expect(["Cash", "GoPay", "Bank Transfer", "QRIS BCA"].map(findMethod)).toEqual(["Tunai", "QRIS", "Transfer", "QRIS"]);
  expect(["Kartu Debit", "Cash + QRIS", "Danamon"].map(findMethod)).toEqual([null, null, null]);
});

test("csv dengan kutip, titik koma, dan baris kosong", () => {
  expect(parseCsv('a,"Kopi, Susu","bilang ""ya"""\r\n\r\nb,"dua\nbaris",c\n')).toEqual([
    ["a", "Kopi, Susu", 'bilang "ya"'],
    [""],
    ["b", "dua\nbaris", "c"],
  ]);
  expect(parseCsv("a;1,5;b\nc;2,5;d")[0]).toEqual(["a", "1,5", "b"]);
});
