"use client";

import useBackupCodeForm from "../hooks/use-backup-code-form";
import type { TwoFactorSetup } from "../types";
import AuthForm from "./auth-form";
import BackupCodeField from "./backup-code-field";

interface BackupCodeFormProps {
  password: string;
  onSetup: (setup: TwoFactorSetup) => void;
}

export default function BackupCodeForm(props: BackupCodeFormProps) {
  const { isPending, message, errors, onSubmit } = useBackupCodeForm(
    props.password,
    props.onSetup,
  );
  return (
    <AuthForm
      label="Lanjut"
      message={message}
      isPending={isPending}
      onSubmit={onSubmit}
    >
      <BackupCodeField errors={errors.code} />
    </AuthForm>
  );
}
