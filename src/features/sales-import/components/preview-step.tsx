"use client";

import Button from "@/components/ui/button/button";
import LoadingButton from "@/components/ui/loading-button/loading-button";
import useImportPreview from "../hooks/use-import-preview";
import type { CsvFile, ImportResult } from "../types";
import ImportErrors from "./import-errors";
import ImportNewProducts from "./import-new-products";
import ImportQuestions from "./import-questions";
import ImportSummary from "./import-summary";

interface PreviewStepProps {
  file: CsvFile;
  productNames: string[];
  onBack: () => void;
  onDone: (result: ImportResult) => void;
}

export default function PreviewStep({ file, productNames, onBack, onDone }: PreviewStepProps) {
  const preview = useImportPreview(file, productNames, onDone);
  const { draft, methods, dateSample, isPending, setDateOrder, setMethod, onSubmit } = preview;
  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
      {(dateSample || methods.length > 0) && (
        <ImportQuestions
          dateSample={dateSample}
          methods={methods}
          onDateOrder={setDateOrder}
          onMethod={setMethod}
        />
      )}
      {draft && <ImportSummary draft={draft} />}
      {draft && draft.errors.length > 0 && <ImportErrors errors={draft.errors} />}
      {draft && draft.newProducts.length > 0 && <ImportNewProducts products={draft.newProducts} />}
      <div className="flex flex-wrap justify-end gap-2">
        <Button variant="outline" disabled={isPending} onClick={onBack}>
          Ubah kolom
        </Button>
        {draft && draft.sales.length > 0 && (
          <LoadingButton type="submit" loading={isPending} loadingLabel="Menyimpan transaksi">
            Simpan {draft.sales.length.toLocaleString("id-ID")} transaksi
          </LoadingButton>
        )}
      </div>
    </form>
  );
}
