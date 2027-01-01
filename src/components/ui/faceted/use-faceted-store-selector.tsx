"use client";

import * as React from "react";
import { type FacetedStore, type FacetedStoreState } from "./faceted-types";

export default function useFacetedStoreSelector<T>(
  store: FacetedStore,
  selector: (state: FacetedStoreState) => T,
): T {
  const getSnapshot = () => selector(store.getState());
  return React.useSyncExternalStore(store.subscribe, getSnapshot, getSnapshot);
}
