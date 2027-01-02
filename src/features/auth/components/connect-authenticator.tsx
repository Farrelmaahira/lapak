"use client";

import Link from "next/link";
import useTotpForm from "../hooks/use-totp-form";
import type { TwoFactorSetup } from "../types";
import AuthenticatorQr from "./authenticator-qr";
import SecurityForm from "./security-form";
import SecurityStep from "./security-step";
import TotpField from "./totp-field";

interface ConnectAuthenticatorProps {
  setup: TwoFactorSetup;
  onVerified: () => void;
}

export default function ConnectAuthenticator(props: ConnectAuthenticatorProps) {
  const { setup, onVerified } = props;
  const { totpURI, secret } = setup;
  const { isPending, message, errors, onSubmit } = useTotpForm(onVerified);
  return (
    <SecurityStep
      key="connect"
      title="Sambungkan Google Authenticator"
      description={
        <>
          Scan QR ini di aplikasinya, atau{" "}
          <Link
            href={totpURI}
            className="rounded-sm text-foreground underline underline-offset-4 ring-ring/50 outline-none focus-visible:ring-3"
          >
            buka langsung di HP ini
          </Link>
          . Aktif setelah kodenya benar.
        </>
      }
    >
      <div className="grid gap-6 md:grid-cols-2">
        <AuthenticatorQr totpURI={totpURI} secret={secret} />
        <SecurityForm
          label="Aktifkan"
          message={message}
          isPending={isPending}
          onSubmit={onSubmit}
        >
          <div className="md:col-span-2">
            <TotpField errors={errors.code} />
          </div>
        </SecurityForm>
      </div>
    </SecurityStep>
  );
}
