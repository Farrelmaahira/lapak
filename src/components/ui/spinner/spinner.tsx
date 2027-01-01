import { IconLoader } from "@tabler/icons-react";
import cn from "@/lib/cn";

interface SpinnerProps extends React.ComponentProps<"svg"> {}

export default function Spinner({ className, ...props }: SpinnerProps) {
  return (
    <IconLoader
      data-slot="spinner"
      role="status"
      aria-label="Loading"
      className={cn("size-4 animate-spin", className)}
      {...props}
    />
  );
}
