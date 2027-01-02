import type { RowText } from "../types";
import findMethod from "./find-method";
import parseDate from "./parse-date";

/** Hal yang artinya tidak pasti di file, jadi perlu ditanyakan ke pemilik. */
export default function findQuestions(rows: { text: RowText }[]) {
  const methods = new Set(rows.map(({ text }) => text.method).filter((method) => method && !findMethod(method)));
  const dateSample = rows.find(({ text }) => {
    const date = parseDate(text.date, "dmy");
    return date && date !== parseDate(text.date, "mdy");
  })?.text.date;
  return { methods: [...methods], dateSample };
}
