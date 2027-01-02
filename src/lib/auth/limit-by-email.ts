import { APIError } from "better-auth/api";
import countAttempts from "./count-attempts";

const MAX_ATTEMPTS = 5;

/** Melengkapi batas per IP milik Better Auth, yang bisa dihindari dengan berganti IP. */
export default async function limitByEmail(email: string) {
  if ((await countAttempts(`login|${email}`)) > MAX_ATTEMPTS) {
    throw new APIError("TOO_MANY_REQUESTS", { code: "TOO_MANY_ATTEMPTS" });
  }
}
