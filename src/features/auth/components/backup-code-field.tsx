import TextField from "@/components/molecules/text-field";

interface BackupCodeFieldProps {
  errors?: string[];
}

export default function BackupCodeField({ errors }: BackupCodeFieldProps) {
  return (
    <TextField
      name="code"
      label="Kode cadangan"
      placeholder="aB3dE-fG7hJ"
      autoComplete="off"
      autoCapitalize="none"
      spellCheck={false}
      errors={errors}
    />
  );
}
