import ChoiceField from "@/components/molecules/choice-field";
import DigitsField from "@/components/molecules/digits-field";
import type { StepFieldsProps } from "@/features/wizard/types";
import { REVENUE_RANGES } from "../options";

export default function TaxStep({ values, errors }: StepFieldsProps) {
  return (
    <>
      <DigitsField
        name="nib"
        label="NIB"
        placeholder="13 digit"
        maxDigits={13}
        defaultValue={values.nib}
        errors={errors.nib}
      />
      <DigitsField
        name="npwp"
        label="NPWP"
        hint="Boleh kosong. Baru wajib sebelum draf SPT disusun."
        placeholder="16 digit"
        maxDigits={16}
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
