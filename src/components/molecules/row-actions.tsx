import Link from "next/link";
import Icons from "@/components/icons";
import buttonVariants from "@/components/ui/button/button-variants";

interface RowActionsProps {
  name: string;
  href: string;
}

export default function RowActions({ name, href }: RowActionsProps) {
  const className = buttonVariants({ variant: "ghost", size: "icon" });
  return (
    <div className="flex justify-end gap-1">
      <Link href={`${href}/edit`} aria-label={`Ubah ${name}`} className={className}>
        <Icons.edit />
      </Link>
      <Link href={`${href}/delete`} aria-label={`Hapus ${name}`} className={className}>
        <Icons.trash />
      </Link>
    </div>
  );
}
