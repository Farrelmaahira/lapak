import type { TaxRule } from "../types";
import coretaxRules from "./coretax-rules";
import dutyRules from "./duty-rules";
import pbjtRules from "./pbjt-rules";
import pphRules from "./pph-rules";

const taxRules = {
  ...pphRules,
  ...pbjtRules,
  ...coretaxRules,
  ...dutyRules,
};

export type RuleTopic = keyof typeof taxRules;

export const RULE_TOPICS = Object.keys(taxRules) as [RuleTopic, ...RuleTopic[]];

export default taxRules as Record<RuleTopic, TaxRule>;
