import ChoiceField from "@/components/molecules/choice-field";
import TextField from "@/components/molecules/text-field";
import type { StepFieldsProps } from "@/features/wizard/types";
import { REVENUE_RANGES } from "../options";

export default function TaxStep({ values, errors }: StepFieldsProps) {
  return (
    <>
      <TextField
        name="nib"
        label="NIB"
        placeholder="13 digit"
        inputMode="numeric"
        autoComplete="off"
        defaultValue={values.nib}
        errors={errors.nib}
      />
      <TextField
        name="npwp"
        label="NPWP"
        hint="Boleh kosong. Baru wajib sebelum draf SPT disusun."
        placeholder="16 digit"
        inputMode="numeric"
        autoComplete="off"
        defaultValue={values.npwp}
        errors={errors.npwp}
      />
      <ChoiceField
        name="revenueRange"
        label="Perkiraan omzet setahun"
        options={REVENUE_RANGES}
        defaultValue={values.revenueRange}
        errors={errors.revenueRange}
      />
    </>
  );
}
