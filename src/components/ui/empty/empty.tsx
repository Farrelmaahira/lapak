import cn from "@/lib/cn";

interface EmptyProps extends React.ComponentProps<"div"> {}

export default function Empty({ className, ...props }: EmptyProps) {
  return (
    <div
      data-slot="empty"
      className={cn(
        "flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-4 rounded-3xl p-6 text-center text-balance",
        className,
      )}
      {...props}
    />
  );
}
