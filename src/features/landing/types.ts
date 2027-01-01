import type { PeepName } from "@/components/atoms/peep";
import type { IconName } from "@/components/icons";

export interface NavEntry {
  label: string;
  href: string;
}

export interface Problem {
  before: string;
  highlight: string;
  peep: PeepName;
}

export interface WorkflowStep {
  title: string;
  copy: string;
}

export interface Feature {
  icon: IconName;
  title: string;
  copy: string;
}

export interface Faq {
  question: string;
  answer: string;
}
