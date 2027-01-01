import Link from "next/link";
import EmptyState from "@/components/molecules/empty-state";
import buttonVariants from "@/components/ui/button/button-variants";
import pages from "@/config/pages";

export default function NotFound() {
  return (
    <div className="px-4 pt-2 pb-6 md:px-6">
      <EmptyState
        illustration="shrugging"
        title="Nggak ketemu"
        description="Mungkin sudah dihapus atau sudah diputusin."
        action={
          <Link href={pages.home.href} className={buttonVariants()}>
            Ke Beranda
          </Link>
        }
      />
    </div>
  );
}
