import type { WizardStep } from "@/features/wizard/types";
import BusinessStep from "./components/business-step";
import LocationStep from "./components/location-step";
import TaxStep from "./components/tax-step";
import TeamStep from "./components/team-step";
import { stepSchemas } from "./schema";

const STEPS: WizardStep[] = [
  {
    id: "identity",
    title: "Kenalkan usaha kamu.",
    schema: stepSchemas.identity,
    Fields: BusinessStep,
  },
  {
    id: "location",
    title: "Di mana lokasinya?",
    schema: stepSchemas.location,
    Fields: LocationStep,
  },
  {
    id: "tax",
    title: "Data untuk pajak.",
    schema: stepSchemas.tax,
    Fields: TaxStep,
  },
  {
    id: "team",
    title: "Karyawan dan PBJT.",
    schema: stepSchemas.team,
    Fields: TeamStep,
  },
];

export default function getSteps() {
  return STEPS;
}
