export type FacetedSelectedValue<Multiple extends boolean> = Multiple extends true
  ? string[]
  : string;

export interface FacetedOption {
  label: string;
  value: string;
}

export interface FacetedStoreState {
  value: string | string[] | undefined;
  items: FacetedOption[];
  multiple: boolean;
}

interface FacetedController {
  isValueControlled: boolean;
  onValueChange?: (value: string | string[] | undefined) => void;
  setOpen: (open: boolean) => void;
}

export interface FacetedStore {
  controller: FacetedController;
  setController: (controller: FacetedController) => void;
  subscribe: (callback: () => void) => () => void;
  getState: () => FacetedStoreState;
  notify: () => void;
  sync: (changes: Partial<FacetedStoreState>) => void;
  setOpen: (open: boolean) => void;
  selectItem: (value: string) => void;
  clear: () => void;
}
