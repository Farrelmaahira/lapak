import Peep, { type PeepName } from "@/components/atoms/peep";
import Empty from "@/components/ui/empty/empty";
import EmptyContent from "@/components/ui/empty/empty-content";
import EmptyDescription from "@/components/ui/empty/empty-description";
import EmptyHeader from "@/components/ui/empty/empty-header";
import EmptyMedia from "@/components/ui/empty/empty-media";
import EmptyTitle from "@/components/ui/empty/empty-title";

export interface IllustratedMessageProps {
  illustration: PeepName;
  title: string;
  description: string;
  action?: React.ReactNode;
  /** `h1` kalau pesan ini satu-satunya isi halaman. */
  heading?: "h1" | "h2";
}

export default function IllustratedMessage(props: IllustratedMessageProps) {
  const { illustration, title, description, action, heading: Heading = "h2" } = props;
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia className="h-44 w-44 items-end overflow-clip rounded-full bg-chart-1">
          <Peep name={illustration} loading="eager" className="h-40 w-auto" />
        </EmptyMedia>
        <EmptyTitle className="mt-3 text-2xl font-semibold tracking-tight">
          <Heading>{title}</Heading>
        </EmptyTitle>
        <EmptyDescription>{description}</EmptyDescription>
      </EmptyHeader>
      {action && <EmptyContent>{action}</EmptyContent>}
    </Empty>
  );
}
