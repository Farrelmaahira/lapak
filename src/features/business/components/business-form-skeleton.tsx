import FieldSkeleton from "@/components/molecules/field-skeleton";
import FormSkeleton from "@/components/molecules/form-skeleton";
import SectionCard from "@/components/molecules/section-card";

export default function BusinessFormSkeleton() {
  return (
    <SectionCard title="Profil usaha" description="Dipakai untuk menghitung pajak dan mengisi SPT">
      <FormSkeleton label="Memuat profil usaha">
        <FieldSkeleton />
        <FieldSkeleton />
        <FieldSkeleton />
        <FieldSkeleton hasHint />
        <FieldSkeleton />
        <FieldSkeleton />
        <FieldSkeleton hasHint />
      </FormSkeleton>
    </SectionCard>
  );
}
