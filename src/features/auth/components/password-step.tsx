import CheckField from "@/components/molecules/check-field";
import type { StepFieldsProps } from "@/features/wizard/types";
import NewPasswordFields from "./new-password-fields";

export default function PasswordStep({ errors }: StepFieldsProps) {
  return (
    <>
      <NewPasswordFields errors={errors} />
      <CheckField
        name="acceptedTerms"
        label="Saya setuju dengan syarat dan kebijakan privasi"
        errors={errors.acceptedTerms}
      />
    </>
  );
}
