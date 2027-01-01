import type { AgentTask } from "@/features/agent/types";
import type { TaxData } from "@/features/tax/types";
import FeatureAgent from "./feature-agent";
import FeatureReason from "./feature-reason";
import FeatureTax from "./feature-tax";
import SectionHeading from "./section-heading";

interface FeatureSectionProps {
  tax: TaxData;
  tasks: AgentTask[];
}

export default function FeatureSection({ tax, tasks }: FeatureSectionProps) {
  return (
    <section
      id="fitur"
      aria-labelledby="fitur-judul"
      className="page-gutter overflow-x-clip py-24 lg:py-36"
    >
      <SectionHeading
        id="fitur-judul"
        title="Yang ribet, kami bantu."
        className="text-center"
      />
      <div className="mt-12 grid grid-cols-1 gap-3 lg:mt-16 lg:grid-cols-2 lg:gap-5">
        <FeatureTax tax={tax} />
        <FeatureReason bill={tax.pphFinal} />
        <FeatureAgent tasks={tasks} />
      </div>
    </section>
  );
}
