import Field from "@/components/ui/field/field";
import FieldDescription from "@/components/ui/field/field-description";
import FieldError from "@/components/ui/field/field-error";
import FieldLabel from "@/components/ui/field/field-label";
import Input from "@/components/ui/input/input";

interface TextFieldProps extends React.ComponentProps<typeof Input> {
  name: string;
  label: string;
  hint?: string;
  errors?: string[];
}

export default function TextField({
  name,
  label,
  hint,
  errors,
  ...props
}: TextFieldProps) {
  const messageId = `${name}-message`;
  return (
    <Field data-invalid={!!errors}>
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      <Input
        id={name}
        name={name}
        aria-invalid={!!errors}
        aria-describedby={errors || hint ? messageId : undefined}
        {...props}
      />
      {errors ? (
        <FieldError id={messageId}>{errors[0]}</FieldError>
      ) : (
        hint && <FieldDescription id={messageId}>{hint}</FieldDescription>
      )}
    </Field>
  );
}
