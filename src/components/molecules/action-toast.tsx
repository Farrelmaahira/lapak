import Doodle, { type DoodleName } from "@/components/atoms/doodle";
import Icons from "@/components/icons";
import Button from "@/components/ui/button/button";
import cn from "@/lib/cn";

export interface ActionToastProps {
  illustration: DoodleName;
  title: string;
  description: string;
  isError?: boolean;
}

interface ActionToastCardProps extends ActionToastProps {
  onClose: () => void;
}

/** Kabar hasil aksi, susunannya sama dengan `IllustratedMessage`. */
export default function ActionToast(props: ActionToastCardProps) {
  const { illustration, title, description, isError, onClose } = props;
  const StatusIcon = isError ? Icons.warning : Icons.check;
  return (
    <div className="w-(--width) rounded-3xl shadow-lg max-[600px]:w-full">
      <div className="flex flex-col items-center rounded-3xl bg-popover p-8 text-center text-balance text-popover-foreground bevel ring-1 ring-border">
        <div className="relative">
          <Doodle name={illustration} className="size-48 sm:size-60" />
          <span
            className={cn(
              "absolute right-1 bottom-1 grid size-13 place-items-center rounded-full bg-popover",
              isError && "text-destructive",
            )}
          >
            <StatusIcon aria-hidden className="size-8" />
          </span>
        </div>
        <p className="mt-6 text-3xl leading-tight font-semibold tracking-tight">{title}</p>
        <p className="mt-2.5 text-lg wrap-anywhere text-muted-foreground">{description}</p>
        <Button className="mt-6 min-w-32" onClick={onClose}>
          Oke
        </Button>
      </div>
    </div>
  );
}
