import SectionCard from "@/components/molecules/section-card";
import Field from "@/components/ui/field/field";
import FieldContent from "@/components/ui/field/field-content";
import FieldDescription from "@/components/ui/field/field-description";
import FieldLabel from "@/components/ui/field/field-label";
import Switch from "@/components/ui/switch/switch";
import formatRupiah from "@/lib/format";
import type { ImportDraft } from "../types";

interface ImportNewProductsProps {
  products: ImportDraft["newProducts"];
}

export default function ImportNewProducts({ products }: ImportNewProductsProps) {
  return (
    <SectionCard
      title="Menu baru"
      description="Ikut ditambahkan ke daftar menumu. Nyalakan PBJT untuk makanan dan minuman siap santap, matikan untuk yang lain."
    >
      <div className="flex flex-col gap-5">
        {products.map(({ name, price }) => (
          <Field key={name} orientation="horizontal">
            <FieldContent>
              <FieldLabel htmlFor={`pbjt ${name}`} className="wrap-anywhere">
                {name}
              </FieldLabel>
              <FieldDescription>{formatRupiah(price)}</FieldDescription>
            </FieldContent>
            <Switch
              id={`pbjt ${name}`}
              name={`pbjt ${name}`}
              aria-label={`${name} kena PBJT`}
              defaultChecked
            />
          </Field>
        ))}
      </div>
    </SectionCard>
  );
}
