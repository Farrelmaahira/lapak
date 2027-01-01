import { PKP_LIMIT, PPH_FREE_LIMIT } from "../constants";
import type { TaxData } from "../types";
import OmzetProgress from "./omzet-progress";

interface OmzetLimitsProps {
  omzet: TaxData["omzet"];
}

export default function OmzetLimits({ omzet }: OmzetLimitsProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <OmzetProgress
        title="Menuju Rp 500 juta"
        description="Lewat dari sini, PPh Final mulai dihitung"
        limit={PPH_FREE_LIMIT}
        {...omzet}
      />
      <OmzetProgress
        title="Menuju Rp 4,8 miliar"
        description="Lewat dari sini, usahamu wajib jadi PKP"
        limit={PKP_LIMIT}
        {...omzet}
      />
    </div>
  );
}
