"use client";

import { useState } from "react";
import Button from "@/components/ui/button/button";
import type { TwoFactorSetup } from "../types";
import BackupCodeList from "./backup-code-list";
import ConnectAuthenticator from "./connect-authenticator";
import SecurityStep from "./security-step";

interface TwoFactorStepsProps {
  setup: TwoFactorSetup;
  onVerified: () => void;
}

export default function TwoFactorSteps(props: TwoFactorStepsProps) {
  const { setup, onVerified } = props;
  const [hasSavedCodes, setHasSavedCodes] = useState(false);
  if (hasSavedCodes) {
    return <ConnectAuthenticator setup={setup} onVerified={onVerified} />;
  }
  return (
    <SecurityStep
      key="codes"
      title="Simpan kode cadangan"
      description="Kode ini hanya tampil sekali. Pakai kalau HP hilang atau kamu lupa password."
    >
      <BackupCodeList codes={setup.backupCodes} />
      <div className="mt-6 flex justify-end">
        <Button onClick={() => setHasSavedCodes(true)}>Sudah disimpan</Button>
      </div>
    </SecurityStep>
  );
}
