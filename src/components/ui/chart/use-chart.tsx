"use client";

import * as React from "react";
import ChartContext from "./chart-context";

export default function useChart() {
  const context = React.useContext(ChartContext);

  if (!context) {
    throw new Error("useChart must be used within a <ChartContainer />");
  }

  return context;
}
