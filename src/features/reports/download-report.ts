import downloadCsv from "@/lib/download-csv";
import type { FinanceReport } from "./types";

export default function downloadReport({
  title,
  items,
  months,
  note,
}: FinanceReport) {
  downloadCsv(`${title.toLowerCase().replaceAll(" ", "-")}.csv`, [
    [title],
    ...items.map(({ label, value }) => [label, value]),
    [note],
    [],
    ["Bulan", "Omzet", "PBJT", "PPh Final"],
    ...months.map(({ month, omzet, pbjt, pphFinal }) => [
      month,
      omzet,
      pbjt,
      pphFinal,
    ]),
  ]);
}
