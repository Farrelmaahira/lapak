import { expect, test, vi } from "vitest";
import store from "@/lib/dummy-store";
import decideTask from "./decide-task";
import { model, picks, sorts } from "./fake-models";
import findCorrections from "./find-corrections";
import proposeCorrections from "./propose-corrections";

vi.mock("./models", () => import("./fake-models"));

const titles = async () =>
  (await findCorrections()).map(({ title, detail }) => `${title}: ${detail}`);

test("pemilah yang gagal menutup jalan, lalu dicoba lagi", async () => {
  model.checker.mockResolvedValueOnce(picks("ngawur"));
  await expect(findCorrections()).rejects.toThrow();
  model.checker.mockResolvedValueOnce(
    sorts(["PRD-1", "PRD-3", "PRD-6", "PRD-8", "PRD-99"], ["PRD-3", "PRD-5"]),
  );
  expect(await titles()).toEqual([
    expect.stringMatching(
      /^Gabungkan 2 .+3 Es Teh Leci.+TRX-1245 dan TRX-1246/,
    ),
    "Tandai Americano tidak kena PBJT: Dari kena jadi tidak kena PBJT",
    "Tandai Es Teh Leci kena PBJT: Dari tidak kena jadi kena PBJT",
  ]);
});

test("dagangan yang sama tidak ditanyakan dua kali ke model", async () => {
  model.checker.mockClear();
  await findCorrections();
  expect(model.checker).not.toHaveBeenCalled();

  store.products.push({ ...store.products[0], id: "PRD-9", name: "Teh Poci" });
  model.checker.mockResolvedValueOnce(sorts(["PRD-9"], []));
  await findCorrections();
  expect(JSON.stringify(model.checker.mock.calls[0][0].prompt)).toContain(
    "Teh Poci",
  );
  expect(JSON.stringify(model.checker.mock.calls[0][0].prompt)).not.toContain(
    "Kopi Susu",
  );
});

test("yang sudah diputuskan atau dibetulkan sendiri tidak diusulkan lagi", async () => {
  const proposal = await proposeCorrections();
  const [duplicate, americano] = proposal?.tasks ?? [];
  await decideTask(duplicate.id, { kind: "rejected" }, "Sari");
  await decideTask(americano.id, { kind: "pbjtStatus", isPbjt: true }, "Sari");
  expect(await titles()).toEqual([
    "Tandai Es Teh Leci kena PBJT: Dari tidak kena jadi kena PBJT",
  ]);

  const tea = store.products.find(({ name }) => name === "Es Teh Leci");
  if (tea) tea.isPbjt = true;
  expect(await proposeCorrections()).toBeNull();
});
