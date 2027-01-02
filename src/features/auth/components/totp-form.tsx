"use client";

import useTotpForm from "../hooks/use-totp-form";
import AuthForm from "./auth-form";
import TotpField from "./totp-field";

interface TotpFormProps {
  label: string;
}

export default function TotpForm({ label }: TotpFormProps) {
  const { isPending, message, errors, onSubmit } = useTotpForm();
  return (
    <AuthForm
      label={label}
      message={message}
      isPending={isPending}
      onSubmit={onSubmit}
    >
      <TotpField errors={errors.code} />
    </AuthForm>
  );
}
