"use client";

import StatusBadge from "@/components/atoms/status-badge";
import SectionCard from "@/components/molecules/section-card";
import ChangePasswordForm from "./change-password-form";
import SecurityRow from "./security-row";
import TwoFactorSettings from "./two-factor-settings";

interface SecurityCardProps {
  hasTwoFactor: boolean;
}

export default function SecurityCard({ hasTwoFactor }: SecurityCardProps) {
  return (
    <SectionCard title="Keamanan akun" description="Cara kamu masuk ke lapak">
      <div className="flex flex-col gap-8">
        <SecurityRow
          title="Verifikasi 2 langkah"
          description={
            hasTwoFactor
              ? "Setiap masuk, kamu diminta kode dari Google Authenticator."
              : 'Masuk pakai password dan kode dari HP. Tanpa ini kamu tidak punya kode cadangan, jadi belum bisa memakai halaman "Lupa password".'
          }
          status={
            <StatusBadge tone={hasTwoFactor ? "success" : "neutral"}>
              {hasTwoFactor ? "Aktif" : "Belum aktif"}
            </StatusBadge>
          }
          actionLabel={hasTwoFactor ? "Matikan" : "Nyalakan"}
        >
          {(close) => (
            <TwoFactorSettings isEnabled={hasTwoFactor} onChanged={close} />
          )}
        </SecurityRow>
        <SecurityRow
          title="Password"
          description="Setelah diganti, semua perangkat lain dikeluarkan dari akunmu."
          actionLabel="Ganti password"
        >
          {(close) => <ChangePasswordForm onChanged={close} />}
        </SecurityRow>
      </div>
    </SectionCard>
  );
}
