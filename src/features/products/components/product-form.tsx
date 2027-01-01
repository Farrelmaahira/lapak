"use client";

import AmountField from "@/components/molecules/amount-field";
import FormActions from "@/components/molecules/form-actions";
import TextField from "@/components/molecules/text-field";
import Field from "@/components/ui/field/field";
import FieldContent from "@/components/ui/field/field-content";
import FieldDescription from "@/components/ui/field/field-description";
import FieldGroup from "@/components/ui/field/field-group";
import FieldLabel from "@/components/ui/field/field-label";
import Switch from "@/components/ui/switch/switch";
import useApiAction from "@/hooks/use-api-action";
import useZodForm from "@/hooks/use-zod-form";
import api from "@/lib/api-client";
import { productFormSchema, type Product } from "../schema";

interface ProductFormProps {
  product?: Product;
}

export default function ProductForm({ product }: ProductFormProps) {
  const { run, isPending } = useApiAction();
  const { errors, onSubmit } = useZodForm(productFormSchema, (body) =>
    run(
      () =>
        product
          ? api(`/products/${product.id}`, { method: "PUT", body })
          : api("/products", { method: "POST", body }),
      { success: `${body.name} disimpan`, redirectTo: "/products" },
    ),
  );
  return (
    <form onSubmit={onSubmit} noValidate>
      <FieldGroup className="grid gap-5 md:grid-cols-2">
        <TextField
          name="name"
          label="Nama dagangan"
          defaultValue={product?.name}
          errors={errors.name}
        />
        <AmountField
          name="price"
          label="Harga (Rp)"
          defaultValue={product?.price}
          errors={errors.price}
        />
        <Field orientation="horizontal" className="md:col-span-2">
          <FieldContent>
            <FieldLabel htmlFor="isPbjt">Kena PBJT</FieldLabel>
            <FieldDescription>Nyalakan untuk makanan dan minuman siap santap.</FieldDescription>
          </FieldContent>
          <Switch id="isPbjt" name="isPbjt" defaultChecked={product?.isPbjt ?? true} />
        </Field>
      </FieldGroup>
      <FormActions label="Simpan" isPending={isPending} cancelHref="/products" />
    </form>
  );
}
