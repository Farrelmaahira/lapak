/** Dipakai sebagai `ref`, jadi acuannya harus tetap sama di setiap render. */
export default function focusElement(node: HTMLElement | null) {
  node?.focus();
}
