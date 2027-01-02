import getSession from "@/lib/auth/get-session";
import BendaharaWidget from "./bendahara-widget";

export default async function BendaharaSection() {
  const session = await getSession();
  if (!session) return null;
  return (
    <BendaharaWidget signedInAt={session.session.createdAt.toISOString()} />
  );
}
