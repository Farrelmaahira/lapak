import type { TaxData } from "@/features/tax/types";
import features from "../data/features";
import FeatureTitle from "./feature-title";
import TaxSlip from "./tax-slip";

interface FeatureTaxProps {
  tax: TaxData;
}

export default function FeatureTax({ tax }: FeatureTaxProps) {
  return (
    <div className="grid items-center gap-10 overflow-clip rounded-3xl bg-chart-1 p-7 text-black lg:col-span-2 lg:h-[24rem] lg:grid-cols-2 lg:gap-16 lg:rounded-[2.5rem] lg:p-12">
      <div className="lg:order-2">
        <FeatureTitle {...features.tax} />
        <p className="mt-5 text-lg text-pretty">
          Nggak semua usaha kena dua-duanya.
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <TaxSlip bill={tax.pphFinal} className="-rotate-4 sm:translate-y-6" />
        <TaxSlip bill={tax.pbjt} className="rotate-3 sm:-translate-y-6" />
      </div>
    </div>
  );
}
