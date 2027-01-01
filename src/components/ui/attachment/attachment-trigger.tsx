import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import cn from "@/lib/cn";

interface AttachmentTriggerProps extends useRender.ComponentProps<"button"> {}

export default function AttachmentTrigger({
  className,
  render,
  type,
  ...props
}: AttachmentTriggerProps) {
  return useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(
      {
        type: render ? type : (type ?? "button"),
        className: cn("absolute inset-0 z-10 outline-none", className),
      },
      props,
    ),
    render,
    state: {
      slot: "attachment-trigger",
    },
  });
}
