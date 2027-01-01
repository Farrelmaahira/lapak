import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import cn from "@/lib/cn";

interface AccordionProps extends AccordionPrimitive.Root.Props {}

export default function Accordion({ className, ...props }: AccordionProps) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn("flex w-full flex-col", className)}
      {...props}
    />
  );
}
