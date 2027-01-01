import type { TaxBill } from "@/features/tax/types";
import features from "../data/features";
import FeatureTitle from "./feature-title";
import ReasonBreakdown from "./reason-breakdown";

interface FeatureReasonProps {
  bill: TaxBill;
}

export default function FeatureReason({ bill }: FeatureReasonProps) {
  return (
    <div className="flex flex-col justify-between gap-12 rounded-3xl bg-card p-5 pt-7 lg:rounded-[2.5rem] lg:p-12">
      <FeatureTitle {...features.reason} className="max-lg:px-2" />
      <ReasonBreakdown bill={bill} />
    </div>
  );
}
