import { expect, test } from "vitest";
import reviewDraft from "./review-draft";

const grounding =
  "Hubungi Kring Pajak 1500200. PPh Final: Rp289.550. Lapor lewat Coretax.";

test("jawaban yang angkanya dari alat lolos", () => {
  expect(
    reviewDraft("Pajakmu Rp289.550. Lapor lewat Coretax.", grounding),
  ).toEqual([]);
});

test.each([
  ["", "kosong"],
  ["Pajakmu Rp300.000.", "Rp300.000"],
  ["Panggil rekapOmzet untuk melihat omzetmu.", "rekapOmzet"],
  ["Aku buat koreksi_pbjt dulu.", "koreksi_pbjt"],
])("jawaban bermasalah dikembalikan: %s", (draft, reason) => {
  expect(reviewDraft(draft, grounding).join(" ")).toContain(reason);
});
