"use client";

import * as React from "react";
import { Command as CommandPrimitive } from "cmdk";
import cn from "@/lib/cn";
import useFacetedStore from "./use-faceted-store";
import useFacetedStoreSelector from "./use-faceted-store-selector";
import getSelectedValues from "./get-selected-values";
import FacetedSeparator from "./faceted-separator";
import FacetedGroup from "./faceted-group";
import FacetedCommandItem from "./faceted-command-item";

interface FacetedClearProps extends React.ComponentProps<typeof CommandPrimitive.Item> {}

export default function FacetedClear({
  className,
  children = "Clear",
  onSelect,
  ...props
}: FacetedClearProps) {
  const store = useFacetedStore("FacetedClear");
  const hasSelection = useFacetedStoreSelector(
    store,
    (state) => getSelectedValues(state.value).length > 0,
  );

  if (!hasSelection) return null;

  return (
    <>
      <FacetedSeparator />
      <FacetedGroup>
        <FacetedCommandItem
          data-slot="faceted-clear"
          className={cn("justify-center text-center", className)}
          onSelect={(value) => {
            onSelect?.(value);
            store.clear();
          }}
          {...props}
        >
          {children}
        </FacetedCommandItem>
      </FacetedGroup>
    </>
  );
}
