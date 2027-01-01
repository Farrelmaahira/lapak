import FieldError from "@/components/ui/field/field-error";
import RadioGroup from "@/components/ui/radio-group/radio-group";
import RadioGroupItem from "@/components/ui/radio-group/radio-group-item";

interface ChoiceFieldProps {
  name: string;
  label: string;
  options: readonly string[];
  defaultValue?: string;
  errors?: string[];
  onValueChange?: (value: string) => void;
}

/** Pilihan pendek yang semuanya langsung terlihat. */
export default function ChoiceField(props: ChoiceFieldProps) {
  const { name, label, options, defaultValue, errors, onValueChange } = props;
  return (
    <div data-slot="field">
      <p id={`${name}-label`} className="mb-2 font-medium" data-slot="choice-label">
        {label}
      </p>
      <RadioGroup
        name={name}
        defaultValue={defaultValue}
        onValueChange={(value) => onValueChange?.(String(value))}
        aria-labelledby={`${name}-label`}
        aria-describedby={errors ? `${name}-message` : undefined}
        className="flex flex-wrap"
      >
        {options.map((option) => (
          <label
            key={option}
            className="flex min-h-12 cursor-pointer items-center gap-2.5 rounded-2xl bg-secondary px-4 py-2 font-medium transition-colors has-data-checked:bg-primary has-data-checked:text-primary-foreground"
          >
            <RadioGroupItem value={option} className="bg-card" />
            {option}
          </label>
        ))}
      </RadioGroup>
      {errors && (
        <FieldError id={`${name}-message`} className="mt-2">
          {errors[0]}
        </FieldError>
      )}
    </div>
  );
}
