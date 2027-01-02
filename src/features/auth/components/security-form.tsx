import FormActions from "@/components/molecules/form-actions";
import FieldError from "@/components/ui/field/field-error";
import FieldGroup from "@/components/ui/field/field-group";

interface SecurityFormProps {
  label: string;
  message?: string;
  isPending: boolean;
  isDestructive?: boolean;
  onSubmit: React.FormEventHandler<HTMLFormElement>;
  children: React.ReactNode;
}

export default function SecurityForm(props: SecurityFormProps) {
  const { message, onSubmit, children, ...action } = props;
  return (
    <form onSubmit={onSubmit} noValidate>
      <FieldGroup className="grid gap-5 md:grid-cols-2">{children}</FieldGroup>
      <FieldError className="mt-4">{message}</FieldError>
      <FormActions {...action} />
    </form>
  );
}
