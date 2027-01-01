"use client";

import { Combobox as ComboboxPrimitive } from "@base-ui/react";

interface ComboboxCollectionProps extends ComboboxPrimitive.Collection.Props {}

export default function ComboboxCollection({ ...props }: ComboboxCollectionProps) {
  return <ComboboxPrimitive.Collection data-slot="combobox-collection" {...props} />;
}
