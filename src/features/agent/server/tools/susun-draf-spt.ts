import { tool } from "ai";
import { z } from "zod";
import proposeSpt from "../propose-spt";
import runSafely from "./run-safely";

const susunDrafSpt = tool({
  description:
    "Susun draf SPT Tahunan dari rekap setahun untuk diperiksa pemilik. Ditolak kalau ada nominal yang belum diputuskan atau NPWP kosong.",
  inputSchema: z.object({}),
  execute: (_input, { abortSignal }) =>
    runSafely(() => proposeSpt(abortSignal)),
});

export default susunDrafSpt;
