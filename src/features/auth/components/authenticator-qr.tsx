import { QRCodeSVG } from "qrcode.react";

interface AuthenticatorQrProps {
  totpURI: string;
  secret: string;
}

export default function AuthenticatorQr(props: AuthenticatorQrProps) {
  const { totpURI, secret } = props;
  return (
    <div className="text-center">
      <QRCodeSVG
        value={totpURI}
        size={200}
        marginSize={2}
        title="QR untuk Google Authenticator"
        className="mx-auto rounded-2xl"
      />
      <p className="mt-4">
        Tidak bisa scan? Ketik kunci ini di aplikasi:
        <br />
        <span className="font-mono break-all">{secret}</span>
      </p>
    </div>
  );
}
