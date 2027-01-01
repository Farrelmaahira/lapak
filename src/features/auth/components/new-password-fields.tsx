import PasswordField from "./password-field";

interface NewPasswordFieldsProps {
  errors: Record<string, string[] | undefined>;
}

export default function NewPasswordFields({ errors }: NewPasswordFieldsProps) {
  return (
    <>
      <PasswordField
        autoComplete="new-password"
        placeholder="Min. 8, huruf dan angka"
        errors={errors.password}
      />
      <PasswordField
        name="passwordConfirmation"
        label="Konfirmasi password"
        autoComplete="new-password"
        placeholder="Ketik sekali lagi"
        errors={errors.passwordConfirmation}
      />
    </>
  );
}
