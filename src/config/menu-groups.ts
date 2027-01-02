import type { PageKey } from "./pages";

const menuGroups: { label: string; pages: PageKey[] }[] = [
  { label: "Usaha", pages: ["home", "cashier", "sales", "products", "reports"] },
  { label: "Pajak", pages: ["tax", "spt"] },
  { label: "Agent", pages: ["ask", "history"] },
];

export default menuGroups;
