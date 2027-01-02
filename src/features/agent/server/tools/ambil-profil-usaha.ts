import { tool } from "ai";
import { z } from "zod";
import getBusiness from "@/features/business/server/business.service";
import getSptDraft from "@/features/tax/server/spt.service";
import runSafely from "./run-safely";

const ambilProfilUsaha = tool({
  description:
    "Bentuk dan jenis usaha, kota, tarif PBJT, NPWP, dan apa yang masih kurang untuk SPT.",
  inputSchema: z.object({}),
  execute: () =>
    runSafely(async () => {
      const [{ name, type, city, npwp, pbjtRate }, { checks }] =
        await Promise.all([getBusiness(), getSptDraft()]);
      const missing = checks.filter(({ isComplete }) => !isComplete);
      return {
        nama: name,
        bentuk: "usaha perorangan",
        jenis: type,
        kota: city,
        tarifPbjt: `${pbjtRate}%`,
        npwp: npwp ? "sudah diisi" : "belum diisi",
        kurangUntukSpt: missing.map(
          ({ label, detail }) => `${label}: ${detail}`,
        ),
      };
    }),
});

export default ambilProfilUsaha;
