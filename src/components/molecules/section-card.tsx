import Card from "@/components/ui/card/card";
import CardAction from "@/components/ui/card/card-action";
import CardContent from "@/components/ui/card/card-content";
import CardDescription from "@/components/ui/card/card-description";
import CardHeader from "@/components/ui/card/card-header";
import CardTitle from "@/components/ui/card/card-title";

interface SectionCardProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  isActionWide?: boolean;
  children: React.ReactNode;
}

const WIDE_ACTION =
  "@max-xl/card-header:col-span-full @max-xl/card-header:col-start-1 @max-xl/card-header:row-start-3 @max-xl/card-header:mt-3 @max-xl/card-header:w-full";

export default function SectionCard({
  title,
  description,
  action,
  isActionWide,
  children,
}: SectionCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && (
          <CardDescription className="col-start-1">
            {description}
          </CardDescription>
        )}
        {action && (
          <CardAction className={isActionWide ? WIDE_ACTION : undefined}>
            {action}
          </CardAction>
        )}
      </CardHeader>
      <CardContent className="flex flex-1 flex-col">{children}</CardContent>
    </Card>
  );
}
