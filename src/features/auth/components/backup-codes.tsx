import Button from "@/components/ui/button/button";
import AuthHeading from "./auth-heading";
import BackupCodeList from "./backup-code-list";

interface BackupCodesProps {
  codes: string[];
  onContinue: () => void;
}

export default function BackupCodes({ codes, onContinue }: BackupCodesProps) {
  return (
    <>
      <AuthHeading title="Simpan kode cadangan.">
        Kode ini satu-satunya jalan masuk kalau HP hilang atau kamu lupa
        password. Catat sekarang, karena tidak akan ditampilkan lagi.
      </AuthHeading>
      <div className="mt-8">
        <BackupCodeList codes={codes} />
      </div>
      <Button
        className="mt-7 h-14 w-full rounded-full text-lg"
        onClick={onContinue}
      >
        Sudah saya simpan
      </Button>
    </>
  );
}
