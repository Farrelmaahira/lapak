import ApiError from "@/lib/api/api-error";
import getSession from "./get-session";

export default async function requireUser() {
  const session = await getSession();
  if (!session) throw new ApiError(401, "Masuk dulu, ya");
  return session.user;
}
