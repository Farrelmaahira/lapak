import cn from "@/lib/cn";

interface KbdGroupProps extends React.ComponentProps<"div"> {}

export default function KbdGroup({ className, ...props }: KbdGroupProps) {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  );
}
