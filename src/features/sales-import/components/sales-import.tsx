"use client";

import StepProgress from "@/features/wizard/components/step-progress";
import focusElement from "@/features/wizard/focus-element";
import useImportSteps from "../hooks/use-import-steps";
import ColumnStep from "./column-step";
import ImportDone from "./import-done";
import PreviewStep from "./preview-step";
import UploadStep from "./upload-step";

interface SalesImportProps {
  productNames: string[];
}

const TITLES = ["Pilih file CSV", "Cocokkan kolomnya", "Periksa, lalu simpan"];

export default function SalesImport({ productNames }: SalesImportProps) {
  const { step, file, result, chooseFile, chooseColumns, setResult, restart, back } =
    useImportSteps();
  if (result) return <ImportDone result={result} onRestart={restart} />;
  return (
    <div className="w-full max-w-3xl">
      <StepProgress index={step} total={TITLES.length} />
      {/* Pindah langkah memindahkan fokus ke judulnya, supaya pembaca layar ikut pindah. */}
      <h2
        key={step}
        ref={file ? focusElement : undefined}
        tabIndex={-1}
        className="mb-5 text-2xl font-semibold tracking-tight outline-none"
      >
        {TITLES[step]}
      </h2>
      {step === 0 && <UploadStep onDone={chooseFile} />}
      {step === 1 && file && <ColumnStep file={file} onBack={back} onDone={chooseColumns} />}
      {step === 2 && file && (
        <PreviewStep file={file} productNames={productNames} onBack={back} onDone={setResult} />
      )}
    </div>
  );
}
