import { createContext } from "react";
import type { DecisionKind } from "./types";

interface DecisionsValue {
  decisions: Record<string, DecisionKind>;
  markDecided: (taskId: string, kind: DecisionKind) => void;
}

const DecisionsContext = createContext<DecisionsValue | null>(null);

export default DecisionsContext;
