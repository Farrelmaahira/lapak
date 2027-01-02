import { expect, test } from "vitest";
import formatRupiah from "@/lib/format";
import findUngrounded from "./find-ungrounded";

const grounding = [
  `PPh Final: ${formatRupiah(289_550)}, omzet ${formatRupiah(557_910_000)}`,
  "Batas bebas Rp500 juta, tarif 0,5%, batas Rp4,8 miliar",
  "Dibayar paling lambat tanggal 15 bulan berikutnya. Jawab dalam 14 hari.",
  '{"omzet":58410000}',
].join("\n");

test.each([
  "Pajakmu Rp289.550, dibayar paling lambat 15 Januari 2027.",
  "Omzetmu sekitar Rp558 juta, sudah lewat Rp500 juta.",
  "Tarifnya 0,5 persen sampai omzet Rp4,8 M setahun.",
  "1. Buka Coretax.\n2. Isi omzet Rp 58.410.000.",
  "Menurut PP 20 Tahun 2026 dan PMK 164/2023, jawab suratnya dalam 14 hari.",
  "Cek 3 dagangan ini, lalu lanjut ke PPh 21 dan SPT 2026.",
])("angka dari alat atau catatan diterima: %s", (answer) => {
  expect(findUngrounded(answer, grounding)).toEqual([]);
});

test.each([
  ["Pajakmu Rp289.000.", "Rp289.000"],
  ["Tarifnya 1% dari omzet.", "1%"],
  ["Batasnya Rp5 miliar setahun.", "Rp5 miliar"],
  ["Bayar paling lambat tanggal 20.", "tanggal 20"],
  ["Jawab suratnya dalam 30 hari.", "30 hari"],
  ["Pajakmu Rp0.", "Rp0"],
  ["Omzetmu 4,570,000 rupiah.", "4,570,000"],
])("angka karangan ketahuan: %s", (answer, figure) => {
  expect(findUngrounded(answer, grounding)).toEqual([figure]);
});
