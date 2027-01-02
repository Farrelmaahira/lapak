import Field from "@/components/ui/field/field";
import FieldError from "@/components/ui/field/field-error";
import FieldLabel from "@/components/ui/field/field-label";
import Select from "@/components/ui/select/select";
import SelectContent from "@/components/ui/select/select-content";
import SelectItem from "@/components/ui/select/select-item";
import SelectTrigger from "@/components/ui/select/select-trigger";
import SelectValue from "@/components/ui/select/select-value";

interface SelectFieldProps {
  name: string;
  label: string;
  options: readonly string[];
  defaultValue?: string;
  errors?: string[];
}

export default function SelectField(props: SelectFieldProps) {
  const { name, label, options, defaultValue, errors } = props;
  const messageId = `${name}-message`;
  return (
    <Field data-invalid={!!errors}>
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      <Select name={name} defaultValue={defaultValue ?? null}>
        <SelectTrigger
          id={name}
          className="w-full rounded-2xl md:text-sm"
          aria-invalid={!!errors}
          aria-describedby={errors ? messageId : undefined}
        >
          <SelectValue placeholder="Pilih satu" />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option} value={option}>
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {errors && <FieldError id={messageId}>{errors[0]}</FieldError>}
    </Field>
  );
}
