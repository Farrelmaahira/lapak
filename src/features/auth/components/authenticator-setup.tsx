import AuthHeading from "./auth-heading";
import AuthenticatorQr from "./authenticator-qr";
import TextLink from "./text-link";
import TotpForm from "./totp-form";

interface AuthenticatorSetupProps {
  totpURI: string;
  secret: string;
}

export default function AuthenticatorSetup(props: AuthenticatorSetupProps) {
  const { totpURI, secret } = props;
  return (
    <>
      <AuthHeading title="Sambungkan Google Authenticator.">
        Scan QR ini di aplikasinya, atau{" "}
        <TextLink href={totpURI}>buka langsung di HP ini</TextLink>.
      </AuthHeading>
      <div className="mt-8">
        <AuthenticatorQr totpURI={totpURI} secret={secret} />
      </div>
      <TotpForm label="Aktifkan" />
    </>
  );
}
