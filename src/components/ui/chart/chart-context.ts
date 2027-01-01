"use client";

import * as React from "react";
import { type ChartConfig } from "./chart-types";

type ChartContextProps = {
  config: ChartConfig;
};

const ChartContext = React.createContext<ChartContextProps | null>(null);

export default ChartContext;
