import cn from "@/lib/cn";

export default function LaptopFrame({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("@container", className)} {...props}>
      <div className="mx-[6cqw] rounded-t-[2cqw] bg-primary p-[1.1cqw] pb-[1.6cqw]">
        <div className="relative aspect-[1440/900] overflow-clip rounded-[1cqw] bg-background">
          {children}
        </div>
      </div>
      <div className="relative h-[2cqw] rounded-b-[2cqw] bg-[oklch(0.72_0_0)]">
        <span className="absolute left-1/2 h-[0.9cqw] w-[13cqw] -translate-x-1/2 rounded-b-[0.9cqw] bg-[oklch(0.56_0_0)]" />
      </div>
    </div>
  );
}
