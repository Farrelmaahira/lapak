import findDelimiter from "./find-delimiter";

/** Baris kosong ikut dikembalikan supaya nomor barisnya sama dengan di Excel. */
export default function parseCsv(source: string): string[][] {
  const text = source.replace(/\r\n?/g, "\n").replace(/\n+$/, "");
  const delimiter = findDelimiter(text);
  const rows: string[][] = [[]];
  let cell = "";
  let isQuoted = false;

  for (let index = 0; index <= text.length; index++) {
    const char = text[index];
    if (isQuoted && char !== undefined) {
      if (char !== '"') cell += char;
      else if (text[index + 1] === '"') cell += text[++index];
      else isQuoted = false;
    } else if (char === '"' && cell.trim() === "") {
      isQuoted = true;
    } else if (char === delimiter || char === "\n" || char === undefined) {
      rows[rows.length - 1].push(cell.trim());
      cell = "";
      if (char === "\n") rows.push([]);
    } else {
      cell += char;
    }
  }
  return rows;
}
