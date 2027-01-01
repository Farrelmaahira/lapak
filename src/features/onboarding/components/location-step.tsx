import TextField from "@/components/molecules/text-field";
import RegionFields from "@/features/regions/components/region-fields";
import type { StepFieldsProps } from "@/features/wizard/types";

export default function LocationStep({ values, errors }: StepFieldsProps) {
  return (
    <>
      <RegionFields values={values} errors={errors} />
      <TextField
        name="address"
        label="Alamat usaha"
        placeholder="Jalan, nomor, kelurahan"
        autoComplete="street-address"
        defaultValue={values.address}
        errors={errors.address}
      />
    </>
  );
}
