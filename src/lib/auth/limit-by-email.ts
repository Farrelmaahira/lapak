import { APIError } from "better-auth/api";
import { prisma } from "../prisma";

const WINDOW_MS = 60_000;
const MAX_ATTEMPTS = 5;

/** Melengkapi batas per IP milik Better Auth, yang bisa dihindari dengan berganti IP. */
export default async function limitByEmail(email: string) {
  const now = Date.now();
  const expired = now - WINDOW_MS;
  const [{ count }] = await prisma.$queryRaw<{ count: number }[]>`
    INSERT INTO "rate_limit" ("id", "key", "count", "lastRequest")
    VALUES (${crypto.randomUUID()}, ${`login|${email}`}, 1, ${now})
    ON CONFLICT ("key") DO UPDATE SET
      "count" = CASE WHEN "rate_limit"."lastRequest" <= ${expired} THEN 1
        ELSE "rate_limit"."count" + 1 END,
      "lastRequest" = CASE WHEN "rate_limit"."lastRequest" <= ${expired} THEN ${now}
        ELSE "rate_limit"."lastRequest" END
    RETURNING "count"`;
  if (count > MAX_ATTEMPTS) throw new APIError("TOO_MANY_REQUESTS", { code: "TOO_MANY_ATTEMPTS" });
}
