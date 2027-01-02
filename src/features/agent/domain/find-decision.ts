import type { Decision, TaskAction } from "../types";
import isSameAction from "./is-same-action";

export default function findDecision(
  decisions: Decision[],
  action: TaskAction,
) {
  return decisions.find((decision) => isSameAction(decision.action, action));
}
