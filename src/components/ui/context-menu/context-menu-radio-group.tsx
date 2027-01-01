"use client";

import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu";

interface ContextMenuRadioGroupProps extends ContextMenuPrimitive.RadioGroup.Props {}

export default function ContextMenuRadioGroup({ ...props }: ContextMenuRadioGroupProps) {
  return <ContextMenuPrimitive.RadioGroup data-slot="context-menu-radio-group" {...props} />;
}
