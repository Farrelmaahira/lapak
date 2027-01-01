"use client";

import * as React from "react";
import { Command as CommandPrimitive } from "cmdk";
import useFacetedStore from "./use-faceted-store";
import useFacetedStoreSelector from "./use-faceted-store-selector";
import getIsValueSelected from "./get-is-value-selected";
import FacetedCommandItem from "./faceted-command-item";

interface FacetedItemProps extends React.ComponentProps<typeof CommandPrimitive.Item> {
  value: string;
}

export default function FacetedItem({ value, onSelect, ...props }: FacetedItemProps) {
  const store = useFacetedStore("FacetedItem");
  const isSelected = useFacetedStoreSelector(store, (state) =>
    getIsValueSelected(state.value, state.multiple, value),
  );

  return (
    <FacetedCommandItem
      data-slot="faceted-item"
      data-checked={isSelected || undefined}
      aria-checked={isSelected}
      onSelect={() => {
        if (onSelect) {
          onSelect(value);
          return;
        }
        store.selectItem(value);
      }}
      {...props}
    />
  );
}
