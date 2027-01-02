"use client";

import { useState } from "react";
import DecisionsContext from "../decisions-context";
import type { DecisionKind } from "../types";

interface DecisionsProviderProps {
  children: React.ReactNode;
}

export default function DecisionsProvider({
  children,
}: DecisionsProviderProps) {
  const [decisions, setDecisions] = useState<Record<string, DecisionKind>>({});
  const markDecided = (taskId: string, kind: DecisionKind) =>
    setDecisions((current) => ({ ...current, [taskId]: kind }));
  return (
    <DecisionsContext value={{ decisions, markDecided }}>
      {children}
    </DecisionsContext>
  );
}
