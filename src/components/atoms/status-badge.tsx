import Badge from "@/components/ui/badge/badge";
import cn from "@/lib/cn";

const TONES = {
  success: "bg-primary text-primary-foreground",
  danger: "bg-destructive text-white",
  warning: "border-foreground bg-transparent text-foreground",
  neutral: "bg-muted text-foreground",
};

export type StatusTone = keyof typeof TONES;

interface StatusBadgeProps {
  tone: StatusTone;
  children: React.ReactNode;
  className?: string;
}

export default function StatusBadge({
  tone,
  children,
  className,
}: StatusBadgeProps) {
  return (
    <Badge className={cn("h-7 px-3 text-sm", TONES[tone], className)}>
      {children}
    </Badge>
  );
}
