"use client";

import { type FacetedOption } from "./faceted-types";

const labelsCache = new WeakMap<FacetedOption[], Map<string, string>>();

export default function getLabels(items: FacetedOption[]) {
  let labels = labelsCache.get(items);
  if (!labels) {
    labels = new Map(items.map((item) => [item.value, item.label]));
    labelsCache.set(items, labels);
  }
  return labels;
}
