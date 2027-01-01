import Icons, { type IconName } from "@/components/icons";
import Card from "@/components/ui/card/card";
import Empty from "@/components/ui/empty/empty";
import EmptyContent from "@/components/ui/empty/empty-content";
import EmptyDescription from "@/components/ui/empty/empty-description";
import EmptyHeader from "@/components/ui/empty/empty-header";
import EmptyMedia from "@/components/ui/empty/empty-media";
import EmptyTitle from "@/components/ui/empty/empty-title";

interface EmptyStateProps {
  icon: IconName;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export default function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  const StateIcon = Icons[icon];
  return (
    <Card>
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <StateIcon />
          </EmptyMedia>
          <EmptyTitle>{title}</EmptyTitle>
          <EmptyDescription>{description}</EmptyDescription>
        </EmptyHeader>
        {action && <EmptyContent>{action}</EmptyContent>}
      </Empty>
    </Card>
  );
}
