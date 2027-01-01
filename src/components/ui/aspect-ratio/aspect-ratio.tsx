import cn from "@/lib/cn";

interface AspectRatioProps extends React.ComponentProps<"div"> {
  ratio: number;
}

export default function AspectRatio({ ratio, className, ...props }: AspectRatioProps) {
  return (
    <div
      data-slot="aspect-ratio"
      style={
        {
          "--ratio": ratio,
        } as React.CSSProperties
      }
      className={cn("relative aspect-(--ratio)", className)}
      {...props}
    />
  );
}
