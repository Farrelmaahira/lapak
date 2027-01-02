import SelectField from "@/components/molecules/select-field";
import TextField from "@/components/molecules/text-field";
import type { StepFieldsProps } from "@/features/wizard/types";
import { FNB_TYPES } from "../options";

export default function BusinessStep({ values, errors }: StepFieldsProps) {
  return (
    <>
      <p className="font-medium">
        LAPAK baru untuk usaha perorangan. CV, firma, PT, dan koperasi belum
        bisa, karena aturan pajaknya berbeda.
      </p>
      <TextField
        name="name"
        label="Nama usaha"
        placeholder="Kedai Senja"
        autoComplete="organization"
        defaultValue={values.name}
        errors={errors.name}
      />
      <SelectField
        name="fnbType"
        label="Jenis usaha"
        options={FNB_TYPES}
        defaultValue={values.fnbType}
        errors={errors.fnbType}
      />
    </>
  );
}
