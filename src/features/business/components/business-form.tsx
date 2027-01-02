"use client";

import DigitsField from "@/components/molecules/digits-field";
import FormActions from "@/components/molecules/form-actions";
import SectionCard from "@/components/molecules/section-card";
import SelectField from "@/components/molecules/select-field";
import TextField from "@/components/molecules/text-field";
import FieldGroup from "@/components/ui/field/field-group";
import { FNB_TYPES } from "@/features/onboarding/options";
import RegionFields from "@/features/regions/components/region-fields";
import useBusinessForm from "../hooks/use-business-form";
import type { Business } from "../types";

interface BusinessFormProps {
  business: Business;
}

export default function BusinessForm({ business }: BusinessFormProps) {
  const { errors, isPending, onSubmit } = useBusinessForm();
  const { cityId } = business;
  return (
    <SectionCard
      title="Profil usaha"
      description="Dipakai untuk menghitung pajak dan mengisi SPT"
    >
      <form onSubmit={onSubmit} noValidate>
        <FieldGroup className="grid gap-5 md:grid-cols-2">
          <TextField
            name="name"
            label="Nama usaha"
            defaultValue={business.name}
            errors={errors.name}
          />
          <TextField
            name="owner"
            label="Nama pemilik"
            defaultValue={business.owner}
            errors={errors.owner}
          />
          <SelectField
            name="type"
            label="Jenis usaha"
            options={FNB_TYPES}
            defaultValue={business.type}
            errors={errors.type}
          />
          <DigitsField
            name="npwp"
            label="NPWP"
            maxDigits={16}
            hint="Boleh kosong. Baru wajib sebelum draf SPT disusun."
            defaultValue={business.npwp}
            errors={errors.npwp}
          />
          <RegionFields
            values={{ provinceId: cityId.slice(0, 2), cityId }}
            errors={errors}
          />
          <TextField
            name="pbjtRate"
            label="Tarif PBJT (%)"
            type="number"
            hint="Ikut aturan daerahmu"
            defaultValue={business.pbjtRate}
            errors={errors.pbjtRate}
          />
        </FieldGroup>
        <FormActions label="Simpan" isPending={isPending} />
      </form>
    </SectionCard>
  );
}
