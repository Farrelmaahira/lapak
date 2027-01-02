import { generateId } from "ai";
import { useRouter } from "next/navigation";
import pages from "@/config/pages";

export default function useNewChat() {
  const router = useRouter();
  return () => router.push(`${pages.ask.href}/${generateId()}`);
}
