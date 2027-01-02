import { expect, test } from "vitest";
import type { ImportChoices } from "../types";
import buildDraft from "./build-draft";
import columnSchema from "./column-schema";
import listRows from "./list-rows";
import readTable from "./read-table";

const choices: ImportChoices = { dateOrder: "dmy", methods: {} };
const draftOf = (text: string, options: Partial<ImportChoices> = {}) => {
  const file = readTable("pos.csv", text);
  if (!file) throw new Error("tidak terbaca");
  return buildDraft(listRows(file, file.columns), { ...choices, ...options }, ["Kopi Susu"]);
};

const POS = `Laporan Penjualan;;;;;;
Kedai Senja;;;;;;
;;;;;;
Order Date;Receipt Number;Item Name;Qty;Gross Sales;Discounts;Payment Method
31/12/2026 19:05;A-1;kopi  susu;2;Rp44.000;4.000;GoPay
;;Roti Bakar;1;20.000;;
31/12/2026 19:20;A-2;Roti Bakar;1;20.000;;Cash
Total;;;4;84.000;4.000;
`;

test("laporan POS lain jadi transaksi, baris total tidak dihitung", () => {
  const { sales, errors, newProducts, total } = draftOf(POS);
  expect(errors).toEqual([]);
  expect(total).toBe(80_000);
  expect(newProducts).toEqual([{ name: "Roti Bakar", price: 20_000 }]);
  expect(sales).toHaveLength(2);
  expect(sales[0]).toEqual({
    receipt: "A-1",
    date: "2026-12-31",
    time: "19:05",
    method: "QRIS",
    lines: [
      { name: "kopi susu", qty: 2, total: 40_000 },
      { name: "Roti Bakar", qty: 1, total: 20_000 },
    ],
  });
});

test("satu baris salah menolak seluruh transaksinya dan menyebut nomor barisnya", () => {
  const { sales, errors, total } = draftOf(POS.replace("Roti Bakar;1;20.000;;\n31", "Roti Bakar;satu;20.000;;\n31"));
  expect(errors).toEqual([{ row: 6, message: 'Jumlah "satu" tidak terbaca' }]);
  expect(sales.map(({ receipt }) => receipt)).toEqual(["A-2"]);
  expect(total).toBe(20_000);
});

test("nomor yang sama di hari lain adalah transaksi lain", () => {
  const head = "Tanggal,Nomor transaksi,Menu,Jumlah,Harga satuan,Cara bayar\n";
  const { sales } = draftOf(`${head}2026-12-30,1,Kopi Susu,1,22000,Tunai\n2026-12-31,1,Kopi Susu,1,22000,Tunai`);
  expect(sales.map(({ date, time }) => [date, time])).toEqual([["2026-12-30", null], ["2026-12-31", null]]);
});

test("cara bayar campur, tanggal yang belum terjadi, dan pilihan pemilik", () => {
  const head = "Tanggal,Nomor transaksi,Menu,Jumlah,Harga satuan,Cara bayar\n";
  const row = (date: string, method: string) => `${date},1,Kopi Susu,1,22000,${method}\n`;
  expect(draftOf(head + row("2026-12-31", "Cash") + row("2026-12-31", "QRIS")).errors[0].row).toBe(3);
  expect(draftOf(head + row("2999-01-01", "Cash")).errors[0].message).toBe("Tanggalnya belum terjadi");
  const methods = { Kartu: "Transfer" } as const;
  expect(draftOf(head + row("2026-12-31", "Kartu"), { methods }).sales[0].method).toBe("Transfer");
});

test("kolom wajib harus dipilih dan tidak boleh dipakai dua kali", () => {
  const headers = ["Tgl", "No", "Menu", "Qty", "Total", "Bayar"];
  const form = { date: "Tgl", receipt: "No", product: "Menu", qty: "Qty", lineTotal: "Total", method: "Bayar" };
  const schema = columnSchema({ headers, rows: [] });
  expect(schema.parse(form)).toEqual({ date: 0, receipt: 1, product: 2, qty: 3, lineTotal: 4, method: 5 });
  const failed = (change: object) =>
    schema.safeParse({ ...form, ...change }).error?.issues.map(({ path }) => path[0]);
  expect(failed({ date: "" })).toEqual(["date"]);
  expect(failed({ qty: "Menu" })).toEqual(["qty"]);
  expect(failed({ lineTotal: "Tidak ada di file" })).toEqual(["price"]);
});
