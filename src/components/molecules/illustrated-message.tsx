import Doodle, { type DoodleName } from "@/components/atoms/doodle";
import Empty from "@/components/ui/empty/empty";
import EmptyContent from "@/components/ui/empty/empty-content";
import EmptyDescription from "@/components/ui/empty/empty-description";
import EmptyHeader from "@/components/ui/empty/empty-header";
import EmptyMedia from "@/components/ui/empty/empty-media";
import EmptyTitle from "@/components/ui/empty/empty-title";
import cn from "@/lib/cn";

export interface IllustratedMessageProps {
  illustration: DoodleName;
  title: string;
  description: string;
  action?: React.ReactNode;
  /** `h1` kalau pesan ini satu-satunya isi halaman. */
  heading?: "h1" | "h2";
  isCompact?: boolean;
}

export default function IllustratedMessage(props: IllustratedMessageProps) {
  const { illustration, title, description, action, isCompact } = props;
  const Heading = props.heading ?? "h2";
  return (
    <Empty className={cn("[@media(max-height:42rem)]:p-0", isCompact && "p-0")}>
      <EmptyHeader>
        <EmptyMedia>
          <Doodle name={illustration} className={cn(isCompact ? "size-24 sm:size-32" : "size-40 sm:size-52", "[@media(max-height:42rem)]:size-24")} />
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
