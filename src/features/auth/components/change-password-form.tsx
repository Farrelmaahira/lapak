"use client";

import useChangePasswordForm from "../hooks/use-change-password-form";
import NewPasswordFields from "./new-password-fields";
import PasswordField from "./password-field";
import SecurityForm from "./security-form";

interface ChangePasswordFormProps {
  onChanged: () => void;
}

export default function ChangePasswordForm(props: ChangePasswordFormProps) {
  const { errors, isPending, onSubmit } = useChangePasswordForm(
    props.onChanged,
  );
  return (
    <SecurityForm label="Simpan" isPending={isPending} onSubmit={onSubmit}>
      <div className="grid md:col-span-2 md:grid-cols-subgrid">
        <PasswordField
          name="currentPassword"
          label="Password sekarang"
          autoComplete="current-password"
          errors={errors.currentPassword}
        />
      </div>
      <NewPasswordFields label="Password baru" errors={errors} />
    </SecurityForm>
  );
}
