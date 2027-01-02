import SectionCard from "@/components/molecules/section-card";
import Skeleton from "@/components/ui/skeleton/skeleton";
import CashierLayout from "./cashier-layout";

export default function CashierSkeleton() {
  return (
    <div role="status" aria-label="Memuat dagangan">
      <CashierLayout
        products={Array.from({ length: 8 }, (_, index) => (
          <Skeleton key={index} className="h-32 rounded-3xl" />
        ))}
      >
        <SectionCard title="Keranjang">
          <Skeleton className="h-6" />
        </SectionCard>
      </CashierLayout>
    </div>
  );
}
