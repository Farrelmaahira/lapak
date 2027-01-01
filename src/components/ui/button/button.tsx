import { type VariantProps } from "class-variance-authority";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import cn from "@/lib/cn";
import buttonVariants from "./button-variants";

interface ButtonProps extends ButtonPrimitive.Props, VariantProps<typeof buttonVariants> {}

export default function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}
