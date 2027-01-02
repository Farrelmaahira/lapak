import { vi } from "vitest";

vi.mock("@/features/business/server/business.service", async () => {
  const { default: business } = await import("./business");
  return { default: async () => business };
});
