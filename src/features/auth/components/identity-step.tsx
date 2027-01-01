import TextField from "@/components/molecules/text-field";
import type { StepFieldsProps } from "@/features/wizard/types";

export default function IdentityStep({ values, errors }: StepFieldsProps) {
  return (
    <>
      <TextField
        name="name"
        label="Nama lengkap"
        placeholder="Nama sesuai KTP"
        autoComplete="name"
        defaultValue={values.name}
        errors={errors.name}
      />
      <TextField
        name="email"
        type="email"
        label="Email"
        placeholder="nama@email.com"
        autoComplete="email"
        defaultValue={values.email}
        errors={errors.email}
      />
    </>
  );
}
