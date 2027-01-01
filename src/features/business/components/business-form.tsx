"use client";

import FormActions from "@/components/molecules/form-actions";
import SectionCard from "@/components/molecules/section-card";
import TextField from "@/components/molecules/text-field";
import FieldGroup from "@/components/ui/field/field-group";
import useApiAction from "@/hooks/use-api-action";
import useZodForm from "@/hooks/use-zod-form";
import api from "@/lib/api-client";
import { businessFormSchema, type Business } from "../schema";
import BusinessTypeField from "./business-type-field";

interface BusinessFormProps {
  business: Business;
}

export default function BusinessForm({ business }: BusinessFormProps) {
  const { run, isPending } = useApiAction();
  const { errors, onSubmit } = useZodForm(businessFormSchema, (body) =>
    run(() => api("/business", { method: "PUT", body }), { success: "Profil usaha disimpan" }),
  );
  return (
    <SectionCard title="Profil usaha" description="Dipakai untuk menghitung pajak dan mengisi SPT">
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
          <BusinessTypeField defaultValue={business.type} />
          <TextField
            name="city"
            label="Kota atau kabupaten"
            defaultValue={business.city}
            errors={errors.city}
          />
          <TextField
            name="npwp"
            label="NPWP"
            inputMode="numeric"
            hint="Boleh kosong dulu"
            defaultValue={business.npwp}
            errors={errors.npwp}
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
