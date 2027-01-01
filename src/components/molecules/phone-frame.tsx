import cn from "@/lib/cn";

/** Bingkai ponsel. Semua ukuran ikut lebarnya, jadi isi layar cukup pakai satuan em. */
export default function PhoneFrame({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("@container aspect-[390/812]", className)} {...props}>
      <div className="size-full rounded-[14cqw] bg-[oklch(0.45_0_0)] p-[0.9cqw]">
        <div className="size-full rounded-[13.1cqw] bg-primary p-[2.8cqw]">
          <div className="relative size-full overflow-clip rounded-[10.3cqw] bg-background pt-[12cqw] text-[4.2cqw] leading-snug text-foreground">
            <span
              aria-hidden
              className="absolute top-[2.4cqw] left-1/2 h-[7cqw] w-[25cqw] -translate-x-1/2 rounded-full bg-primary"
            />
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
