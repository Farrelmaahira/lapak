"use client";

import SelectField from "@/components/molecules/select-field";
import Button from "@/components/ui/button/button";
import Card from "@/components/ui/card/card";
import CardContent from "@/components/ui/card/card-content";
import FieldGroup from "@/components/ui/field/field-group";
import useZodForm from "@/hooks/use-zod-form";
import columnSchema from "../domain/column-schema";
import IMPORT_FIELDS from "../fields";
import type { ColumnMap, CsvFile, FieldKey } from "../types";

interface ColumnStepProps {
  file: CsvFile;
  onBack: () => void;
  onDone: (columns: ColumnMap) => void;
}

const MISSING = "Tidak ada di file";

export default function ColumnStep({ file, onBack, onDone }: ColumnStepProps) {
  const { errors, onSubmit } = useZodForm(columnSchema(file), onDone);
  const { name, headers, columns } = file;
  return (
    <form onSubmit={onSubmit} noValidate>
      <Card>
        <CardContent>
          <p className="mb-5 text-muted-foreground wrap-anywhere">
            Kolom mana di {name} yang berisi data ini? Yang namanya kami kenali sudah terpilih.
          </p>
          <FieldGroup className="grid gap-5 md:grid-cols-2">
            {Object.entries(IMPORT_FIELDS).map(([key, { label, isRequired }]) => {
              const index = columns[key as FieldKey];
              return (
                <SelectField
                  key={key}
                  name={key}
                  label={isRequired ? label : `${label} (kalau ada)`}
                  options={isRequired ? headers : [MISSING, ...headers]}
                  defaultValue={index === undefined ? (isRequired ? undefined : MISSING) : headers[index]}
                  errors={errors[key]}
                />
              );
            })}
          </FieldGroup>
        </CardContent>
      </Card>
      <div className="mt-6 flex flex-wrap justify-end gap-2">
        <Button variant="outline" onClick={onBack}>
          Ganti file
        </Button>
        <Button type="submit">Lihat hasilnya</Button>
      </div>
    </form>
  );
}
