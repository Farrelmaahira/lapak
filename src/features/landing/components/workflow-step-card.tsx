import PhoneFrame from "@/components/molecules/phone-frame";
import type { WorkflowStep } from "../types";

interface WorkflowStepCardProps extends WorkflowStep {
  number: number;
  screenLabel: string;
  children: React.ReactNode;
}

/** Satu langkah. Di panggung bergulir, layar lebar menumpuk ketiga layarnya saja, HP dan tablet menumpuk seluruh langkahnya. */
export default function WorkflowStepCard({
  number,
  title,
  copy,
  screenLabel,
  children,
}: WorkflowStepCardProps) {
  return (
    <li
      data-step
      className="group/step grid gap-3 lg:grid-cols-2 lg:items-center lg:gap-12 max-lg:group-data-live/workflow:flex max-lg:group-data-live/workflow:flex-col max-lg:group-data-live/workflow:opacity-0 max-lg:group-data-live/workflow:transition-opacity max-lg:group-data-live/workflow:duration-200 max-lg:group-data-live/workflow:[grid-area:1/1] max-lg:group-data-live/workflow:data-active:opacity-100 max-lg:group-data-live/workflow:data-active:delay-150 max-lg:group-data-live/workflow:data-active:duration-500 lg:group-data-live/workflow:block"
    >
      <div className="rounded-3xl bg-card p-6 transition-colors duration-500 group-data-active/step:bg-chart-1 group-data-active/step:text-black max-sm:group-data-live/workflow:px-5 max-sm:group-data-live/workflow:py-4 lg:order-2 lg:p-7">
        <h3 className="text-2xl font-semibold tracking-tight lg:text-3xl">
          {number}. {title}
        </h3>
        <p className="mt-1.5 text-lg text-pretty max-sm:group-data-live/workflow:mt-0.5 max-sm:group-data-live/workflow:text-base">{copy}</p>
      </div>
      <div
        data-panel
        className="relative h-[30rem] max-lg:group-data-live/workflow:h-auto max-lg:group-data-live/workflow:min-h-0 max-lg:group-data-live/workflow:flex-1 lg:h-[36rem] lg:transition-[opacity,scale] lg:duration-700 lg:ease-out lg:group-data-live/workflow:absolute lg:group-data-live/workflow:inset-y-[5svh] lg:group-data-live/workflow:flex lg:group-data-live/workflow:items-center lg:group-data-live/workflow:left-(--page-gutter) lg:group-data-live/workflow:h-auto lg:group-data-live/workflow:w-[41%] lg:group-data-live/workflow:scale-95 lg:group-data-live/workflow:opacity-0 lg:group-data-live/workflow:group-data-active/step:scale-100 lg:group-data-live/workflow:group-data-active/step:opacity-100"
      >
        <PhoneFrame
          role="img"
          aria-label={screenLabel}
          className="mx-auto aspect-[390/725] h-full max-w-full min-w-60 lg:group-data-live/workflow:h-auto lg:group-data-live/workflow:w-[min(100%,48svh)]"
        >
          {children}
        </PhoneFrame>
      </div>
    </li>
  );
}
