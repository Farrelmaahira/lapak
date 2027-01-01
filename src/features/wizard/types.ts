import type { z } from "zod";

export type FormValues = Record<string, string>;

export interface StepFieldsProps {
  values: FormValues;
  errors: Record<string, string[] | undefined>;
}

export interface WizardStep {
  id: string;
  title: string;
  schema: z.ZodType;
  Fields: React.ComponentType<StepFieldsProps>;
}
