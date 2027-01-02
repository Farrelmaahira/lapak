"use client";

import { useState } from "react";
import Button from "@/components/ui/button/button";
import type { TwoFactorSetup } from "../types";
import AuthHeading from "./auth-heading";
import BackupCodeForm from "./backup-code-form";
import TotpForm from "./totp-form";

interface TwoFactorChallengeProps {
  password: string;
  onSetup: (setup: TwoFactorSetup) => void;
}

export default function TwoFactorChallenge(props: TwoFactorChallengeProps) {
  const [isPhoneLost, setIsPhoneLost] = useState(false);
  return (
    <>
      <AuthHeading title={isPhoneLost ? "Ganti HP." : "Satu langkah lagi."}>
        {isPhoneLost
          ? "Ketik satu kode cadangan, lalu sambungkan HP yang baru."
          : "Buka Google Authenticator dan ketik kode untuk LAPAK."}
      </AuthHeading>
      {isPhoneLost ? <BackupCodeForm {...props} /> : <TotpForm label="Masuk" />}
      <Button
        variant="link"
        className="mt-6 w-full text-base"
        onClick={() => setIsPhoneLost(!isPhoneLost)}
      >
        {isPhoneLost ? "Pakai kode dari aplikasi" : "HP hilang atau ganti?"}
      </Button>
    </>
  );
}
