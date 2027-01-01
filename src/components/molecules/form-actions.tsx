import Link from "next/link";
import buttonVariants from "@/components/ui/button/button-variants";
import LoadingButton from "@/components/ui/loading-button/loading-button";

interface FormActionsProps {
  label: string;
  isPending: boolean;
  cancelHref?: string;
  isDestructive?: boolean;
}

export default function FormActions(props: FormActionsProps) {
  const { label, isPending, cancelHref, isDestructive } = props;
  return (
    <div className="mt-6 flex justify-end gap-2">
      {cancelHref && (
        <Link href={cancelHref} className={buttonVariants({ variant: "outline" })}>
          Batal
        </Link>
      )}
      <LoadingButton
        type="submit"
        variant={isDestructive ? "destructive" : "default"}
        loading={isPending}
        loadingLabel="Sebentar"
      >
        {label}
      </LoadingButton>
    </div>
  );
}
