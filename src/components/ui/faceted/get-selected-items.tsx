"use client";

import getLabels from "./get-labels";
import { type FacetedOption } from "./faceted-types";

export default function getSelectedItems(
  values: string[],
  items: FacetedOption[],
): FacetedOption[] {
  const labels = getLabels(items);

  return values.map((value) => ({
    label: labels.get(value) ?? value,
    value,
  }));
}
