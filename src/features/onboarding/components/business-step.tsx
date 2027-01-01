import SelectField from "@/components/molecules/select-field";
import TextField from "@/components/molecules/text-field";
import type { StepFieldsProps } from "@/features/wizard/types";
import { FNB_TYPES, LEGAL_FORMS } from "../options";

export default function BusinessStep({ values, errors }: StepFieldsProps) {
  return (
    <>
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
      <SelectField
        name="legalForm"
        label="Bentuk usaha"
        options={LEGAL_FORMS}
        defaultValue={values.legalForm}
        errors={errors.legalForm}
      />
    </>
  );
}
