import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import cn from "@/lib/cn";

interface AccordionItemProps extends AccordionPrimitive.Item.Props {}

export default function AccordionItem({ className, ...props }: AccordionItemProps) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("not-last:border-b", className)}
      {...props}
    />
  );
}
