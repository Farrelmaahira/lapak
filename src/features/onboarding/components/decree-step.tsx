import TextField from "@/components/molecules/text-field";
import type { StepFieldsProps } from "@/features/wizard/types";

export default function DecreeStep({ values, errors }: StepFieldsProps) {
  return (
    <>
      {/* Ikut dikirim supaya tanggal SK bisa dibandingkan dengan tanggal akta. */}
      <input type="hidden" name="deedDate" defaultValue={values.deedDate} />
      <TextField
        name="decreeNumber"
        label="Nomor SK Kementerian Hukum"
        autoComplete="off"
        defaultValue={values.decreeNumber}
        errors={errors.decreeNumber}
      />
      <TextField
        name="decreeDate"
        type="date"
        label="Tanggal SK"
        defaultValue={values.decreeDate}
        errors={errors.decreeDate}
      />
    </>
  );
}
