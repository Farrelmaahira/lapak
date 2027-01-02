import { use } from "react";
import DecisionsContext from "../decisions-context";

export default function useDecisions() {
  const value = use(DecisionsContext);
  if (!value)
    throw new Error("useDecisions harus dipakai di dalam DecisionsProvider");
  return value;
}
