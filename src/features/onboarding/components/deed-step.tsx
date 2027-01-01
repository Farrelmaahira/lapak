import TextField from "@/components/molecules/text-field";
import type { StepFieldsProps } from "@/features/wizard/types";

export default function DeedStep({ values, errors }: StepFieldsProps) {
  return (
    <>
      <TextField
        name="deedNumber"
        label="Nomor akta"
        autoComplete="off"
        defaultValue={values.deedNumber}
        errors={errors.deedNumber}
      />
      <TextField
        name="deedDate"
        type="date"
        label="Tanggal akta"
        defaultValue={values.deedDate}
        errors={errors.deedDate}
      />
      <TextField
        name="notaryName"
        label="Nama notaris"
        autoComplete="off"
        defaultValue={values.notaryName}
        errors={errors.notaryName}
      />
    </>
  );
}
