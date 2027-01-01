"use client";

import * as React from "react";
import FacetedStoreContext from "./faceted-store-context";

export default function useFacetedStore(name: string) {
  const store = React.useContext(FacetedStoreContext);
  if (!store) {
    throw new Error(`\`${name}\` must be used within \`Faceted\`.`);
  }
  return store;
}
