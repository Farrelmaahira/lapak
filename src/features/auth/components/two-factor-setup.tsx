"use client";

import { useState } from "react";
import type { TwoFactorSetup as Setup } from "../types";
import AuthenticatorSetup from "./authenticator-setup";
import BackupCodes from "./backup-codes";

interface TwoFactorSetupProps {
  setup: Setup;
}

export default function TwoFactorSetup({ setup }: TwoFactorSetupProps) {
  const [hasSavedCodes, setHasSavedCodes] = useState(false);
  const { backupCodes, totpURI, secret } = setup;
  if (hasSavedCodes) {
    return <AuthenticatorSetup totpURI={totpURI} secret={secret} />;
  }
  return (
    <BackupCodes
      codes={backupCodes}
      onContinue={() => setHasSavedCodes(true)}
    />
  );
}
