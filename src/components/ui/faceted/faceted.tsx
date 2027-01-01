"use client";

import * as React from "react";
import { useIsoLayoutEffect } from "@base-ui/utils/useIsoLayoutEffect";
import Popover from "@/components/ui/popover/popover";
import createFacetedStore from "./create-faceted-store";
import getIsFacetedSelectedValue from "./get-is-faceted-selected-value";
import FacetedStoreContext from "./faceted-store-context";
import { type FacetedOption, type FacetedSelectedValue } from "./faceted-types";

const NO_ITEMS: FacetedOption[] = [];

interface FacetedProps<Multiple extends boolean = false> extends Omit<
  React.ComponentProps<typeof Popover>,
  "onOpenChange"
> {
  value?: FacetedSelectedValue<Multiple>;
  defaultValue?: FacetedSelectedValue<Multiple>;
  onValueChange?: (value: FacetedSelectedValue<Multiple> | undefined) => void;
  onOpenChange?: (open: boolean) => void;
  items?: FacetedOption[];
  multiple?: Multiple;
}

export default function Faceted<Multiple extends boolean = false>({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  value,
  defaultValue,
  onValueChange,
  items = NO_ITEMS,
  multiple = false as Multiple,
  ...props
}: FacetedProps<Multiple>) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
  const open = openProp ?? internalOpen;

  const [store] = React.useState(() =>
    createFacetedStore({ value: value ?? defaultValue, items, multiple }),
  );

  useIsoLayoutEffect(() => {
    store.setController({
      isValueControlled: value !== undefined,
      onValueChange(nextValue) {
        if (!getIsFacetedSelectedValue(nextValue, multiple)) return;
        onValueChange?.(nextValue);
      },
      setOpen(nextOpen) {
        onOpenChange?.(nextOpen);
        if (openProp === undefined) setInternalOpen(nextOpen);
      },
    });
  });

  const wasValueControlledRef = React.useRef(value !== undefined);

  useIsoLayoutEffect(() => {
    const isValueControlled = value !== undefined;
    store.sync(
      isValueControlled || wasValueControlledRef.current
        ? { value, items, multiple }
        : { items, multiple },
    );
    wasValueControlledRef.current = isValueControlled;
  }, [store, value, items, multiple]);

  return (
    <FacetedStoreContext.Provider value={store}>
      <Popover data-slot="faceted" open={open} onOpenChange={store.setOpen} {...props} />
    </FacetedStoreContext.Provider>
  );
}
