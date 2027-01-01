"use client";

import IllustratedMessage from "@/components/molecules/illustrated-message";
import type { WizardStep } from "@/features/wizard/types";
import Wizard from "@/features/wizard/components/wizard";
import useRegister from "../hooks/use-register";
import { identityStepSchema, passwordStepSchema } from "../schema";
import IdentityStep from "./identity-step";
import PasswordStep from "./password-step";
import TextLink from "./text-link";

const STEPS: WizardStep[] = [
  {
    id: "identity",
    title: "Urus pajak usaha mulai di sini.",
    schema: identityStepSchema,
    Fields: IdentityStep,
  },
  {
    id: "password",
    title: "Amankan akun kamu.",
    schema: passwordStepSchema,
    Fields: PasswordStep,
  },
];

export default function RegisterForm() {
  const { isSent, isPending, message, register } = useRegister();
  if (isSent) {
    return (
      <IllustratedMessage
        heading="h1"
        illustration="running"
        title="Cek email kamu"
        description="Buka link di email untuk mengaktifkan akun, lalu lanjut isi data usaha."
      />
    );
  }
  return (
    <Wizard
      getSteps={() => STEPS}
      submitLabel="Daftar"
      message={message}
      isPending={isPending}
      onComplete={register}
      intro={
        <p className="mt-5 text-lg font-medium">
          Sudah punya akun? <TextLink href="/login">Masuk</TextLink>
        </p>
      }
    />
  );
}
