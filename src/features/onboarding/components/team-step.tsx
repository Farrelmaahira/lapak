import { useState } from "react";
import ChoiceField from "@/components/molecules/choice-field";
import TextField from "@/components/molecules/text-field";
import type { StepFieldsProps } from "@/features/wizard/types";
import { PBJT_STATUSES, YES_NO } from "../options";

export default function TeamStep({ values, errors }: StepFieldsProps) {
  const [hasEmployees, setHasEmployees] = useState(values.hasEmployees);
  return (
    <>
      <ChoiceField
        name="hasEmployees"
        label="Punya karyawan?"
        options={YES_NO}
        defaultValue={hasEmployees}
        onValueChange={setHasEmployees}
        errors={errors.hasEmployees}
      />
      {hasEmployees === "Ya" && (
        <TextField
          name="employeeCount"
          label="Jumlah karyawan"
          placeholder="Misalnya 5"
          inputMode="numeric"
          autoComplete="off"
          defaultValue={values.employeeCount}
          errors={errors.employeeCount}
        />
      )}
      <ChoiceField
        name="pbjtStatus"
        label="Sudah terdaftar PBJT?"
        options={PBJT_STATUSES}
        defaultValue={values.pbjtStatus}
        errors={errors.pbjtStatus}
      />
    </>
  );
}
