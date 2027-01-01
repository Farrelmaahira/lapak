import Field from "@/components/ui/field/field";
import FieldLabel from "@/components/ui/field/field-label";
import Select from "@/components/ui/select/select";
import SelectContent from "@/components/ui/select/select-content";
import SelectItem from "@/components/ui/select/select-item";
import SelectTrigger from "@/components/ui/select/select-trigger";
import SelectValue from "@/components/ui/select/select-value";
import { BUSINESS_TYPES } from "../schema";

interface BusinessTypeFieldProps {
  defaultValue: string;
}

export default function BusinessTypeField({ defaultValue }: BusinessTypeFieldProps) {
  return (
    <Field>
      <FieldLabel htmlFor="type">Jenis usaha</FieldLabel>
      <Select name="type" defaultValue={defaultValue}>
        <SelectTrigger id="type" className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {BUSINESS_TYPES.map((type) => (
            <SelectItem key={type} value={type}>
              {type}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}
