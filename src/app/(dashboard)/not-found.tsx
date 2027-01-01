import Link from "next/link";
import EmptyState from "@/components/molecules/empty-state";
import buttonVariants from "@/components/ui/button/button-variants";

export default function NotFound() {
  return (
    <div className="px-4 pt-2 pb-6 md:px-6">
      <EmptyState
        icon="search"
        title="Nggak ketemu"
        description="Mungkin sudah dihapus atau sudah diputusin."
        action={
          <Link href="/" className={buttonVariants()}>
            Ke Beranda
          </Link>
        }
      />
    </div>
  );
}
