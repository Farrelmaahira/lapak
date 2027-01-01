import { type VariantProps } from "class-variance-authority";
import cn from "@/lib/cn";
import buttonGroupVariants from "./button-group-variants";

interface ButtonGroupProps
  extends React.ComponentProps<"div">, VariantProps<typeof buttonGroupVariants> {}

export default function ButtonGroup({ className, orientation, ...props }: ButtonGroupProps) {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={cn(buttonGroupVariants({ orientation }), className)}
      {...props}
    />
  );
}
