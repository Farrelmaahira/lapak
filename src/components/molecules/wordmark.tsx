import Link from "next/link";
import Icons from "@/components/icons";

export default function Wordmark() {
  return (
    <Link
      href="/"
      aria-label="LAPAK, ke halaman utama"
      className="group/wordmark inline-flex h-11 items-center gap-2 rounded-lg text-lg font-semibold outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <Icons.app className="size-8 transition-transform duration-300 ease-out group-hover/wordmark:-translate-y-0.5 group-hover/wordmark:-rotate-6" aria-hidden />
      LAPAK
    </Link>
  );
}
