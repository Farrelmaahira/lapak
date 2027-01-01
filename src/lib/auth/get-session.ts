import { headers } from "next/headers";
import { auth } from ".";

export default async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}
