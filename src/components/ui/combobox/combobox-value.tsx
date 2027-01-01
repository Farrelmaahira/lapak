"use client";

import { Combobox as ComboboxPrimitive } from "@base-ui/react";

interface ComboboxValueProps extends ComboboxPrimitive.Value.Props {}

export default function ComboboxValue({ ...props }: ComboboxValueProps) {
  return <ComboboxPrimitive.Value data-slot="combobox-value" {...props} />;
}
