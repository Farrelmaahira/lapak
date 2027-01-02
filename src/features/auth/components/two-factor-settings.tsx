"use client";

import useTwoFactorSettings from "../hooks/use-two-factor-settings";
import PasswordField from "./password-field";
import SecurityForm from "./security-form";
import TwoFactorSteps from "./two-factor-steps";

interface TwoFactorSettingsProps {
  isEnabled: boolean;
  onChanged: () => void;
}

export default function TwoFactorSettings(props: TwoFactorSettingsProps) {
  const { isEnabled, onChanged } = props;
  const { setup, finish, isPending, message, errors, onSubmit } =
    useTwoFactorSettings(isEnabled, onChanged);
  if (setup) return <TwoFactorSteps setup={setup} onVerified={finish} />;
  return (
    <SecurityForm
      label={isEnabled ? "Matikan" : "Lanjut"}
      message={message}
      isPending={isPending}
      isDestructive={isEnabled}
      onSubmit={onSubmit}
    >
      {isEnabled && (
        <p>
          Kode cadanganmu ikut hangus, jadi halaman &quot;Lupa password&quot;
          tidak bisa dipakai lagi.
        </p>
      )}
      <PasswordField
        label="Password sekarang"
        autoComplete="current-password"
        errors={errors.password}
      />
    </SecurityForm>
  );
}
