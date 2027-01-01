import type { FormValues, WizardStep } from "@/features/wizard/types";
import BusinessStep from "./components/business-step";
import DecreeStep from "./components/decree-step";
import DeedStep from "./components/deed-step";
import LocationStep from "./components/location-step";
import TaxStep from "./components/tax-step";
import TeamStep from "./components/team-step";
import { COMPANY_FORMS } from "./options";
import { stepSchemas } from "./schema";

const COMMON: WizardStep[] = [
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
  { id: "tax", title: "Data untuk pajak.", schema: stepSchemas.tax, Fields: TaxStep },
  { id: "team", title: "Karyawan dan PBJT.", schema: stepSchemas.team, Fields: TeamStep },
];

const LEGAL: WizardStep[] = [
  { id: "deed", title: "Akta pendirian.", schema: stepSchemas.deed, Fields: DeedStep },
  { id: "decree", title: "SK pengesahan.", schema: stepSchemas.decree, Fields: DecreeStep },
];

/** Langkah legalitas hanya muncul untuk badan usaha. */
export default function getSteps({ legalForm }: FormValues) {
  return COMPANY_FORMS.some((form) => form === legalForm) ? [...COMMON, ...LEGAL] : COMMON;
}
