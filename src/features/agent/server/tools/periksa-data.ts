import { tool } from "ai";
import { z } from "zod";
import getProducts from "@/features/products/server/products.service";
import findCorrections from "../find-corrections";
import runSafely from "./run-safely";

const periksaData = tool({
  description:
    "Cari transaksi yang tercatat dobel, dan baca semua dagangan beserta status PBJT-nya. Hanya membaca.",
  inputSchema: z.object({}),
  execute: (_input, { abortSignal }) =>
    runSafely(async () => {
      const [corrections, products] = await Promise.all([
        findCorrections(abortSignal),
        getProducts(),
      ]);
      const names = (isPbjt: boolean) =>
        products
          .filter((product) => product.isPbjt === isPbjt)
          .map(({ name }) => name);
      return {
        perluDiputuskanPemilik:
          corrections.length > 0
            ? corrections.map(({ title, detail }) => `${title}: ${detail}`)
            : "tidak ada, datanya sudah rapi",
        kenaPbjt: names(true),
        tidakKenaPbjt: names(false),
      };
    }),
});

export default periksaData;
