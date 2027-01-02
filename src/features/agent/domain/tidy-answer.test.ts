import { expect, test } from "vitest";
import tidyAnswer from "./tidy-answer";

test.each([
  ["Pajakmu Rp 57,910,000.", "Pajakmu Rp 57.910.000."],
  [
    "Pajakmu Rp\u00a01\u202f100\u202f000 setahun.",
    "Pajakmu Rp\u00a01.100.000 setahun.",
  ],
  ["Tarifnya 0,5 % dari omzet.", "Tarifnya 0,5% dari omzet."],
  ["Omzet Rp4,57 juta, tarif 1,05%.", "Omzet Rp4,57 juta, tarif 1,05%."],
  [
    "Klik **Bayar dan Lapor**.  \n\n\n\nSelesai.",
    "Klik Bayar dan Lapor.\n\nSelesai.",
  ],
  [
    "Caranya: 1. Buka Coretax. 2. Klik Lanjut.",
    "Caranya:\n1. Buka Coretax.\n2. Klik Lanjut.",
  ],
  [
    "Bayar sebelum tanggal 15. Kalau libur, mundur.",
    "Bayar sebelum tanggal 15. Kalau libur, mundur.",
  ],
  [
    "1. Buka Coretax\n2. Pilih 411128-420",
    "1. Buka Coretax\n2. Pilih 411128-420",
  ],
])("%s", (raw, tidy) => {
  expect(tidyAnswer(raw)).toBe(tidy);
});
