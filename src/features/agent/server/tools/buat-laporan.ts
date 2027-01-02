import { tool } from "ai";
import { z } from "zod";
import buildReport from "@/features/reports/server/build-report";
import { MONTHS } from "@/lib/months";
import runSafely from "./run-safely";

const month = z.enum(MONTHS);

const buatLaporan = tool({
  description:
    "Buat laporan keuangan (omzet, cara bayar, pajak) untuk rentang bulan, bisa diunduh.",
  inputSchema: z.object({ dari: month, sampai: month }),
  execute: ({ dari, sampai }) => runSafely(() => buildReport(dari, sampai)),
  toModelOutput: ({ output: { title, items, note } }) => ({
    type: "text",
    value: [
      title,
      ...items.map(({ label, value }) => `${label}: ${value}`),
      note,
    ].join("\n"),
  }),
});

export default buatLaporan;
