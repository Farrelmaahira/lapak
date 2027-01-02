import getSession from "@/lib/auth/get-session";
import SecurityCard from "./security-card";

export default async function SecuritySection() {
  const session = await getSession();
  return <SecurityCard hasTwoFactor={!!session?.user.twoFactorEnabled} />;
}
