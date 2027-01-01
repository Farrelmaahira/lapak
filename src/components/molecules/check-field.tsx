import Checkbox from "@/components/ui/checkbox/checkbox";
import FieldError from "@/components/ui/field/field-error";

interface CheckFieldProps {
  name: string;
  label: string;
  errors?: string[];
}

/** Terkirim sebagai `true` saat dicentang, dan tidak terkirim kalau tidak. */
export default function CheckField({ name, label, errors }: CheckFieldProps) {
  return (
    <div data-slot="field">
      <label className="flex w-fit cursor-pointer items-center gap-3 py-1 font-medium">
        <Checkbox
          name={name}
          value="true"
          aria-invalid={!!errors}
          aria-describedby={errors ? `${name}-message` : undefined}
          className="size-6 rounded-lg border-transparent bg-secondary"
        />
        {label}
      </label>
      {errors && (
        <FieldError id={`${name}-message`} className="mt-2">
          {errors[0]}
        </FieldError>
      )}
    </div>
  );
}
