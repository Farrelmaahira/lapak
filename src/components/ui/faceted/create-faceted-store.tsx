"use client";

import { type FacetedStoreState, type FacetedStore } from "./faceted-types";

export default function createFacetedStore(state: FacetedStoreState): FacetedStore {
  const listeners = new Set<() => void>();

  function commitValue(nextValue: string | string[] | undefined) {
    store.controller.onValueChange?.(nextValue);
    if (!store.controller.isValueControlled && !Object.is(state.value, nextValue)) {
      state.value = nextValue;
      store.notify();
    }
  }

  const store: FacetedStore = {
    controller: {
      isValueControlled: false,
      setOpen: () => {},
    },
    setController: (controller) => {
      store.controller = controller;
    },
    subscribe: (callback) => {
      listeners.add(callback);
      return () => listeners.delete(callback);
    },
    getState: () => state,
    notify: () => {
      for (const callback of listeners) {
        callback();
      }
    },
    sync: (changes) => {
      let hasChanged = false;
      for (const key of Object.keys(changes) as (keyof FacetedStoreState)[]) {
        if (Object.is(state[key], changes[key])) continue;
        Object.assign(state, { [key]: changes[key] });
        hasChanged = true;
      }
      if (hasChanged) store.notify();
    },
    setOpen: (open) => store.controller.setOpen(open),
    selectItem: (selectedValue) => {
      if (state.multiple) {
        const selected = Array.isArray(state.value) ? state.value : [];
        commitValue(
          selected.includes(selectedValue)
            ? selected.filter((item) => item !== selectedValue)
            : [...selected, selectedValue],
        );
        return;
      }

      commitValue(state.value === selectedValue ? undefined : selectedValue);
      store.setOpen(false);
    },
    clear: () => {
      commitValue(state.multiple ? [] : undefined);
    },
  };

  return store;
}
