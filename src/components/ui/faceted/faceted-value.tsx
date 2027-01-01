"use client";

import * as React from "react";
import { IconChevronDown } from "@tabler/icons-react";
import cn from "@/lib/cn";
import useFacetedStore from "./use-faceted-store";
import useFacetedStoreSelector from "./use-faceted-store-selector";
import getSelectedValues from "./get-selected-values";
import getSelectedItems from "./get-selected-items";
import FacetedBadgeList from "./faceted-badge-list";
import FacetedBadge from "./faceted-badge";
import { type FacetedOption } from "./faceted-types";

interface FacetedValueProps {
  placeholder?: React.ReactNode;
  children?: React.ReactNode | ((selected: FacetedOption[]) => React.ReactNode);
}

export default function FacetedValue({
  placeholder = "Select options...",
  children,
}: FacetedValueProps) {
  const store = useFacetedStore("FacetedValue");
  const value = useFacetedStoreSelector(store, (state) => state.value);
  const items = useFacetedStoreSelector(store, (state) => state.items);
  const multiple = useFacetedStoreSelector(store, (state) => state.multiple);
  const values = getSelectedValues(value);

  if (typeof children === "function") {
    return children(getSelectedItems(values, items));
  }
  if (children != null) return children;

  const selected = multiple && values.length > 2 ? [] : getSelectedItems(values, items);
  const [item] = selected;

  return (
    <span
      data-slot="faceted-value"
      className={cn(
        "flex w-full min-w-0 items-center gap-1",
        values.length === 0 && "text-muted-foreground",
      )}
    >
      {multiple && values.length > 0 ? (
        <FacetedBadgeList>
          {values.length > 2 ? (
            <FacetedBadge>{values.length} selected</FacetedBadge>
          ) : (
            selected.map((selectedItem) => (
              <FacetedBadge key={selectedItem.value}>
                <span className="truncate">{selectedItem.label}</span>
              </FacetedBadge>
            ))
          )}
        </FacetedBadgeList>
      ) : (
        <span className="truncate">{item ? item.label : placeholder}</span>
      )}
      <IconChevronDown className="ml-auto size-4 shrink-0 text-muted-foreground" />
    </span>
  );
}
