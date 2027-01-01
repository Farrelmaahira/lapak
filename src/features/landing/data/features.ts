import type { Feature } from "../types";

const features = {
  tax: {
    icon: "tax",
    title: "Hitung pajak.",
    copy: "PPh Final dan PBJT, kepisah.",
  },
  agent: {
    icon: "robot",
    title: "Bendahara AI.",
    copy: "Dia nyiapin, kamu yang putusin.",
  },
  reason: {
    icon: "help",
    title: "Kok segini?",
    copy: "Tiap angka ada alasannya.",
  },
} satisfies Record<string, Feature>;

export default features;
