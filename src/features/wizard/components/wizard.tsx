"use client";

import Button from "@/components/ui/button/button";
import AuthForm from "@/features/auth/components/auth-form";
import focusElement from "../focus-element";
import useWizard from "../hooks/use-wizard";
import type { FormValues, WizardStep } from "../types";
import StepProgress from "./step-progress";

interface WizardProps {
  getSteps: (values: FormValues) => WizardStep[];
  submitLabel: string;
  message: string;
  isPending: boolean;
  onComplete: (values: FormValues) => void;
  /** Kalimat di bawah judul. */
  intro?: React.ReactNode;
}

/** Form bertahap. Tiap langkah paling banyak tiga isian. */
export default function Wizard(props: WizardProps) {
  const { getSteps, submitLabel, message, isPending, onComplete, intro } = props;
  const { steps, index, values, errors, next, back } = useWizard(getSteps, onComplete);
  const { id, title, Fields } = steps[index];
  return (
    <>
      <StepProgress index={index} total={steps.length} />
      {/* Pindah langkah memindahkan fokus ke judulnya, supaya pembaca layar ikut pindah. */}
      <h1
        key={`title-${id}`}
        ref={Object.keys(values).length > 0 ? focusElement : undefined}
        tabIndex={-1}
        className="text-display-md font-bold text-balance outline-none"
      >
        {title}
      </h1>
      {intro}
      <AuthForm
        key={`form-${id}`}
        label={index === steps.length - 1 ? submitLabel : "Lanjut"}
        message={message}
        isPending={isPending}
        onSubmit={(event) => {
          event.preventDefault();
          next(event.currentTarget);
        }}
        back={
          index > 0 && (
            <Button
              variant="secondary"
              disabled={isPending}
              onClick={({ currentTarget }) => currentTarget.form && back(currentTarget.form)}
              className="h-14 rounded-full px-7 text-lg"
            >
              Kembali
            </Button>
          )
        }
      >
        <Fields values={values} errors={errors} />
      </AuthForm>
    </>
  );
}
