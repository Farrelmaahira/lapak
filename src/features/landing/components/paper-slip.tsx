import cn from "@/lib/cn";

/** Kertas struk dengan tepi bawah bergerigi. Bayangan di luar karena mask memotongnya. */
export default function PaperSlip({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("drop-shadow-[0_1.2rem_1.6rem_rgb(0_0_0/0.18)]", className)}
      {...props}
    >
      <div className="slip-edge rounded-t-2xl bg-card p-5 pb-9 text-card-foreground">
        {children}
      </div>
    </div>
  );
}
