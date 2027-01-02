import { expect, test, vi } from "vitest";
import getSales from "@/features/sales/server/sales.service";
import getProducts from "@/features/products/server/products.service";
import { POST as IMPORT } from "./route";

vi.mock("@/lib/auth/get-session", () => ({
  default: vi.fn(() => ({ user: { id: "USR-1" } })),
}));

const send = (body: unknown) =>
  new Request("http://test", { method: "POST", body: JSON.stringify(body) });
const imported = {
  sales: [
    {
      receipt: "A-1",
      date: "2026-12-30",
      time: null,
      method: "QRIS",
      lines: [
        { name: "nasi goreng", qty: 2, total: 50_000 },
        { name: "Sambal Botol", qty: 1, total: 30_000 },
      ],
    },
  ],
  newProducts: [{ name: "Sambal Botol", price: 30_000, isPbjt: false }],
};

test("impor menyimpan transaksi dan menu baru, lalu melewati yang sudah masuk", async () => {
  const before = await getSales();
  const [sales, december] = [before.recent.length, Number(before.monthly[11].current)];
  const first = await IMPORT(send(imported), {});
  expect(first.status).toBe(201);
  expect((await first.json()).data).toEqual({ saved: 1, skipped: 0 });
  expect((await (await IMPORT(send(imported), {})).json()).data).toEqual({ saved: 0, skipped: 1 });

  const after = await getSales();
  expect(after.recent).toHaveLength(sales + 1);
  expect(Number(after.monthly[11].current)).toBe(december + 80_000);
  const sale = after.recent.find(({ id }) => id === "IMPOR-2026-12-30-A-1");
  expect(sale).toMatchObject({ items: "2 Nasi Goreng, 1 Sambal Botol", total: 80_000, isPbjt: true });
  const products = await getProducts();
  expect(products.filter(({ name }) => name === "Sambal Botol")).toHaveLength(1);
});

test("impor yang salah ditolak tanpa menyimpan sebagian", async () => {
  const before = (await getSales()).recent.length;
  const [sale] = imported.sales;
  const fresh = { ...sale, receipt: "B-1", lines: [sale.lines[0]] };
  const unknown = { ...sale, receipt: "B-2", lines: [{ name: "Entah", qty: 1, total: 1 }] };
  const bodies = [
    { sales: [fresh, unknown], newProducts: [] },
    { sales: [{ ...fresh, date: "2999-01-01" }], newProducts: [] },
    { sales: [], newProducts: [] },
  ];
  for (const body of bodies) expect((await IMPORT(send(body), {})).status).toBe(422);
  expect((await getSales()).recent).toHaveLength(before);
});
