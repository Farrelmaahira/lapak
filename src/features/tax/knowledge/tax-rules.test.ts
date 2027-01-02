import { expect, test } from "vitest";
import taxRules, { RULE_TOPICS } from "./tax-rules";

const OFFICIAL_HOSTS = [
  "pajak.go.id",
  "www.pajak.go.id",
  "peraturan.bpk.go.id",
  "fiskal.kemenkeu.go.id",
];

test.each(RULE_TOPICS)(
  "catatan %s ringkas dan hanya dari sumber resmi",
  (topic) => {
    const { title, facts, sources } = taxRules[topic];
    expect(title).not.toBe("");
    expect(facts.split(/\s+/).length).toBeLessThan(130);
    expect(sources.length).toBeGreaterThan(0);
    for (const { url } of sources)
      expect(OFFICIAL_HOSTS).toContain(new URL(url).hostname);
  },
);
