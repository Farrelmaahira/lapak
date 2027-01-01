"use client";

import * as React from "react";
import { type FacetedStore } from "./faceted-types";

const FacetedStoreContext = React.createContext<FacetedStore | null>(null);

export default FacetedStoreContext;
