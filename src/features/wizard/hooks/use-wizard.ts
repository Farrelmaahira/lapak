import { useState } from "react";
import { z } from "zod";
import readForm from "../read-form";
import type { FormValues, StepFieldsProps, WizardStep } from "../types";

/** Nilai mentah tiap langkah dikumpulkan, lalu server mengeceknya lagi sekaligus. */
export default function useWizard(
  getSteps: (values: FormValues) => WizardStep[],
  onComplete: (values: FormValues) => void,
) {
  const [index, setIndex] = useState(0);
  const [values, setValues] = useState<FormValues>({});
  const [errors, setErrors] = useState<StepFieldsProps["errors"]>({});
  const steps = getSteps(values);

  const next = (form: HTMLFormElement) => {
    const entries = readForm(form);
    const result = steps[index].schema.safeParse(entries);
    setErrors(result.success ? {} : z.flattenError(result.error).fieldErrors);
    if (!result.success) return;
    const merged = { ...values, ...entries };
    setValues(merged);
    if (index === getSteps(merged).length - 1) onComplete(merged);
    else setIndex(index + 1);
  };

  const back = (form: HTMLFormElement) => {
    setValues({ ...values, ...readForm(form) });
    setErrors({});
    setIndex(index - 1);
  };

  return { steps, index, values, errors, next, back };
}
