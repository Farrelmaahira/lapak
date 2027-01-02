import TextField from "@/components/molecules/text-field";

interface TotpFieldProps {
  errors?: string[];
}

export default function TotpField({ errors }: TotpFieldProps) {
  return (
    <TextField
      name="code"
      label="Kode 6 digit"
      placeholder="123456"
      inputMode="numeric"
      autoComplete="one-time-code"
      maxLength={7}
      errors={errors}
    />
  );
}
