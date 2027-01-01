import Icons, { type IconName } from "@/components/icons";
import Card from "@/components/ui/card/card";
import CardAction from "@/components/ui/card/card-action";
import CardDescription from "@/components/ui/card/card-description";
import CardHeader from "@/components/ui/card/card-header";
import CardTitle from "@/components/ui/card/card-title";

interface StatCardProps {
  icon: IconName;
  label: string;
  value: string;
  note: string;
}

export default function StatCard({ icon, label, value, note }: StatCardProps) {
  const Icon = Icons[icon];
  return (
    <Card>
      <CardHeader>
        <CardDescription>{label}</CardDescription>
        <CardTitle className="col-span-full text-2xl font-semibold tabular-nums @[280px]/card-header:text-3xl">
          {value}
        </CardTitle>
        <CardDescription>{note}</CardDescription>
        <CardAction className="row-span-1">
          <Icon className="size-5 text-muted-foreground" aria-hidden />
        </CardAction>
      </CardHeader>
    </Card>
  );
}
