import { type FormEvent, useState } from "react";
import useApiAction from "@/hooks/use-api-action";
import api from "@/lib/api-client";
import buildDraft from "../domain/build-draft";
import findDateOrder from "../domain/find-date-order";
import findQuestions from "../domain/find-questions";
import listRows from "../domain/list-rows";
import type { CsvFile, DateOrder, ImportChoices, ImportResult } from "../types";

/** Pratinjau baru dihitung setelah semua yang tidak pasti dijawab pemilik. */
export default function useImportPreview(
  file: CsvFile,
  productNames: string[],
  onDone: (result: ImportResult) => void,
) {
  const rows = listRows(file, file.columns);
  const questions = findQuestions(rows);
  const knownOrder = findDateOrder(rows.map(({ text }) => text.date));
  const [chosenOrder, setDateOrder] = useState<DateOrder | null>(null);
  const [methods, setMethods] = useState<ImportChoices["methods"]>({});
  const { run, isPending } = useApiAction();

  const dateOrder = knownOrder ?? chosenOrder;
  const isAnswered = questions.methods.every((name) => methods[name]);
  const draft = dateOrder && isAnswered ? buildDraft(rows, { dateOrder, methods }, productNames) : null;

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!draft) return;
    const form = new FormData(event.currentTarget);
    const newProducts = draft.newProducts.map((product) => ({
      ...product,
      isPbjt: form.has(`pbjt ${product.name}`),
    }));
    run(
      async () =>
        onDone(
          await api<ImportResult>("/sales/import", {
            method: "POST",
            body: { sales: draft.sales, newProducts },
          }),
        ),
      { failure: "Transaksi belum tersimpan" },
    );
  };

  return {
    draft,
    methods: questions.methods,
    dateSample: knownOrder ? undefined : questions.dateSample,
    isPending,
    setDateOrder,
    setMethod: (name: string, method: ImportChoices["methods"][string]) =>
      setMethods((current) => ({ ...current, [name]: method })),
    onSubmit,
  };
}
