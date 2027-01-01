import type { FormValues } from "./types";

export default function readForm(form: HTMLFormElement) {
  return Object.fromEntries(new FormData(form)) as FormValues;
}
