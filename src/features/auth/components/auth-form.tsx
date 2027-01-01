import FieldError from "@/components/ui/field/field-error";
import FieldGroup from "@/components/ui/field/field-group";
import LoadingButton from "@/components/ui/loading-button/loading-button";

interface AuthFormProps {
  label: string;
  message: string;
  isPending: boolean;
  onSubmit: React.FormEventHandler<HTMLFormElement>;
  back?: React.ReactNode;
  children: React.ReactNode;
}

/** `method="post"` mencegah password masuk ke URL kalau form terkirim sebelum JavaScript siap. */
export default function AuthForm(props: AuthFormProps) {
  const { label, message, isPending, onSubmit, back, children } = props;
  return (
    <form
      method="post"
      onSubmit={onSubmit}
      noValidate
      className="mt-8 [--destructive:#8f0f15]"
    >
      <FieldGroup className="form-large">{children}</FieldGroup>
      {message && <FieldError className="mt-5 text-base font-medium">{message}</FieldError>}
      <div className="mt-7 flex gap-3">
        {back}
        <div className="flex-1">
          <LoadingButton
            type="submit"
            loading={isPending}
            loadingLabel="Sebentar"
            className="h-14 w-full rounded-full text-lg"
          >
            {label}
          </LoadingButton>
        </div>
      </div>
    </form>
  );
}
