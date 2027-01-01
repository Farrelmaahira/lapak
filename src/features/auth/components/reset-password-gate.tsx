import IllustratedMessage from "@/components/molecules/illustrated-message";
import ResetPasswordForm from "./reset-password-form";
import TextLink from "./text-link";

interface ResetPasswordGateProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

/** Better Auth sudah mengecek token sebelum mengarahkan ke sini. Tanpa token berarti link basi. */
export default async function ResetPasswordGate({ searchParams }: ResetPasswordGateProps) {
  const { token } = await searchParams;
  if (typeof token === "string") return <ResetPasswordForm token={token} />;
  return (
    <IllustratedMessage
      heading="h1"
      illustration="shrugging"
      title="Link ini sudah tidak berlaku"
      description="Mungkin sudah dipakai atau lewat 1 jam."
      action={<TextLink href="/forgot-password">Minta link baru</TextLink>}
    />
  );
}
