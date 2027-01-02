import { useState } from "react";
import readTable from "../domain/read-table";
import { MAX_FILE_BYTES } from "../schema";
import type { CsvFile } from "../types";

/** File dibaca di browser. Yang dikirim ke server hanya transaksi yang sudah diperiksa pemilik. */
export default function useCsvFile(onDone: (file: CsvFile) => void) {
  const [error, setError] = useState<string>();

  const pick = async ([file]: File[]) => {
    if (!file) return;
    if (!/\.csv$/i.test(file.name)) {
      return setError("Filenya harus berakhiran .csv. Dari Excel, pilih Simpan sebagai lalu CSV.");
    }
    if (file.size > MAX_FILE_BYTES) {
      return setError("Filenya lebih dari 2 MB. Bagi dulu, misalnya per bulan.");
    }
    const table = readTable(file.name, await file.text());
    if (table) onDone(table);
    else setError("Judul kolom atau isinya tidak ketemu. Pastikan satu baris berisi satu menu.");
  };

  return { error, pick };
}
