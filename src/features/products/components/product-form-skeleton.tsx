import FieldSkeleton from "@/components/molecules/field-skeleton";
import FormSkeleton from "@/components/molecules/form-skeleton";
import Skeleton from "@/components/ui/skeleton/skeleton";

export default function ProductFormSkeleton() {
  return (
    <FormSkeleton label="Memuat dagangan">
      <FieldSkeleton />
      <FieldSkeleton />
      <Skeleton className="h-[3.95rem] rounded-2xl md:col-span-2 md:h-[2.65rem]" />
    </FormSkeleton>
  );
}
