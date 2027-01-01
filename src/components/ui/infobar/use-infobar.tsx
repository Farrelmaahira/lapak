"use client";

import * as React from "react";
import InfobarContext from "./infobar-context";

export default function useInfobar() {
  const context = React.useContext(InfobarContext);
  if (!context) {
    throw new Error("useInfobar must be used within a InfobarProvider.");
  }

  return context;
}
