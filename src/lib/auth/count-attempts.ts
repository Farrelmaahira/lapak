import { prisma } from "../prisma";

const WINDOW_MS = 60_000;

export default async function countAttempts(key: string) {
  const now = Date.now();
  const expired = now - WINDOW_MS;
  const [{ count }] = await prisma.$queryRaw<{ count: number }[]>`
    INSERT INTO "rate_limit" ("id", "key", "count", "lastRequest")
    VALUES (${crypto.randomUUID()}, ${key}, 1, ${now})
    ON CONFLICT ("key") DO UPDATE SET
      "count" = CASE WHEN "rate_limit"."lastRequest" <= ${expired} THEN 1
        ELSE "rate_limit"."count" + 1 END,
      "lastRequest" = CASE WHEN "rate_limit"."lastRequest" <= ${expired} THEN ${now}
        ELSE "rate_limit"."lastRequest" END
    RETURNING "count"`;
  return count;
}
