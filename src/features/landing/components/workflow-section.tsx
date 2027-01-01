import type { SalesData } from "@/features/sales/types";
import type { TaxData } from "@/features/tax/types";
import workflowSteps from "../data/workflow-steps";
import ScreenApprove from "./screen-approve";
import ScreenCount from "./screen-count";
import ScreenRecord from "./screen-record";
import SectionHeading from "./section-heading";
import WorkflowStepCard from "./workflow-step-card";

interface WorkflowSectionProps {
  sales: SalesData;
  tax: TaxData;
}

export default function WorkflowSection({ sales, tax }: WorkflowSectionProps) {
  const omzet = sales.summary.thisMonth;
  const bills = [tax.pbjt, tax.pphFinal];
  return (
    <section
      id="cara-kerja"
      aria-labelledby="cara-kerja-judul"
      className="relative"
    >
      <div data-workflow className="group/workflow data-live:h-[300svh]">
        <div className="page-gutter py-24 group-data-live/workflow:sticky group-data-live/workflow:top-0 group-data-live/workflow:flex group-data-live/workflow:h-svh group-data-live/workflow:flex-col group-data-live/workflow:justify-center group-data-live/workflow:pt-20 group-data-live/workflow:pb-6 lg:py-36 lg:group-data-live/workflow:py-0 lg:group-data-live/workflow:pl-[54%]">
          <SectionHeading id="cara-kerja-judul" title="Cuma tiga langkah." />
          <div className="mt-10 flex max-lg:group-data-live/workflow:mt-6 max-lg:group-data-live/workflow:min-h-0 max-lg:group-data-live/workflow:flex-1">
            <ol className="grid flex-1 grid-cols-1 gap-12 group-data-live/workflow:gap-3 max-lg:group-data-live/workflow:grid-rows-1">
              <WorkflowStepCard
                number={1}
                {...workflowSteps.record}
                screenLabel="Layar catatan jualan di LAPAK"
              >
                <ScreenRecord sales={sales.recent} omzet={omzet} />
              </WorkflowStepCard>
              <WorkflowStepCard
                number={2}
                {...workflowSteps.count}
                screenLabel="Layar hitungan PBJT dan PPh Final di LAPAK"
              >
                <ScreenCount omzet={omzet} bills={bills} />
              </WorkflowStepCard>
              <WorkflowStepCard
                number={3}
                {...workflowSteps.approve}
                screenLabel="Layar draf pajak yang menunggu persetujuanmu"
              >
                <ScreenApprove bills={bills} />
              </WorkflowStepCard>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
