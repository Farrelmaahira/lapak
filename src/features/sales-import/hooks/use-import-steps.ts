import { useState } from "react";
import type { ColumnMap, CsvFile, ImportResult } from "../types";

/** Langkah 0 memilih file, 1 mencocokkan kolom, 2 memeriksa hasilnya. */
export default function useImportSteps() {
  const [step, setStep] = useState(0);
  const [file, setFile] = useState<CsvFile | null>(null);
  const [result, setResult] = useState<ImportResult | null>(null);

  const chooseFile = (chosen: CsvFile) => {
    setFile(chosen);
    setStep(1);
  };
  const chooseColumns = (columns: ColumnMap) => {
    setFile((current) => current && { ...current, columns });
    setStep(2);
  };
  const restart = () => {
    setResult(null);
    setStep(0);
  };
  const back = () => setStep(step - 1);

  return { step, file, result, chooseFile, chooseColumns, setResult, restart, back };
}
