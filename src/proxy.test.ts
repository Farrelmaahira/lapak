import { NextRequest } from "next/server";
import { expect, test, vi } from "vitest";
import getSession from "@/lib/auth/get-session";
import proxy, { config } from "./proxy";

vi.mock("@/lib/auth/get-session", () => ({ default: vi.fn() }));

const visit = (path: string) => proxy(new NextRequest(`http://test${path}`));
const isMatched = (path: string) =>
  new RegExp(`^${config.matcher[0]}$`).test(path);

test("tanpa sesi, hanya halaman publik yang terbuka", async () => {
  vi.mocked(getSession).mockResolvedValue(null);
  for (const path of ["/", "/login", "/register", "/forgot-password"]) {
    expect((await visit(path)).headers.get("location")).toBeNull();
  }
  for (const path of ["/dashboard", "/tasks/1/edit", "/login/x", "/baru"]) {
    const response = await visit(path);
    expect(response.headers.get("location")).toBe("http://test/login");
  }
});

test("dengan sesi, dashboard terbuka", async () => {
  vi.mocked(getSession).mockResolvedValue({ user: {} } as never);
  const response = await visit("/dashboard");
  expect(response.headers.get("location")).toBeNull();
});

test("matcher hanya melewatkan API dan berkas statis", () => {
  const skipped = ["/api/products", "/_next/static/a.js", "/logo.svg"];
  const checked = ["/dashboard", "/apiary", "/products/a.png/edit", "/a.rsc"];
  expect(skipped.some(isMatched)).toBe(false);
  expect(checked.every(isMatched)).toBe(true);
});
