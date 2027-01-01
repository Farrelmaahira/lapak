import Combobox from "@/components/ui/combobox/combobox";
import ComboboxContent from "@/components/ui/combobox/combobox-content";
import ComboboxEmpty from "@/components/ui/combobox/combobox-empty";
import ComboboxInput from "@/components/ui/combobox/combobox-input";
import ComboboxItem from "@/components/ui/combobox/combobox-item";
import ComboboxList from "@/components/ui/combobox/combobox-list";
import Field from "@/components/ui/field/field";
import FieldError from "@/components/ui/field/field-error";
import FieldLabel from "@/components/ui/field/field-label";

interface SearchOption {
  value: string;
  label: string;
}

interface SearchSelectFieldProps {
  name: string;
  label: string;
  placeholder: string;
  options: SearchOption[];
  value: SearchOption | null;
  onValueChange: (option: SearchOption | null) => void;
  disabled?: boolean;
  errors?: string[];
}

export default function SearchSelectField(props: SearchSelectFieldProps) {
  const { name, label, placeholder, options, value, onValueChange, disabled, errors } = props;
  const messageId = `${name}-message`;
  return (
    <Field data-invalid={!!errors}>
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      <Combobox
        items={options}
        value={value}
        onValueChange={onValueChange}
        name={name}
        disabled={disabled}
      >
        <ComboboxInput
          id={name}
          placeholder={placeholder}
          disabled={disabled}
          className="w-full"
          aria-invalid={!!errors}
          aria-describedby={errors ? messageId : undefined}
        />
        <ComboboxContent>
          <ComboboxEmpty>Tidak ketemu</ComboboxEmpty>
          <ComboboxList>
            {(option: SearchOption) => (
              <ComboboxItem key={option.value} value={option} className="py-2.5 pl-3 text-base">
                {option.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      {errors && <FieldError id={messageId}>{errors[0]}</FieldError>}
    </Field>
  );
}
