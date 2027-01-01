"use client";

import * as React from "react";

export default function useComboboxAnchor() {
  return React.useRef<HTMLDivElement | null>(null);
}
