import cn from "@/lib/cn";

interface EmptyTitleProps extends React.ComponentProps<"div"> {}

export default function EmptyTitle({ className, ...props }: EmptyTitleProps) {
  return (
    <div
      data-slot="empty-title"
      className={cn("text-lg leading-snug font-medium", className)}
      {...props}
    />
  );
}
