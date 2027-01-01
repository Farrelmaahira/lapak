"use client";

import * as React from "react";
import { IconChevronRight } from "@tabler/icons-react";
import Button from "@/components/ui/button/button";
import cn from "@/lib/cn";
import useCarousel from "./use-carousel";

interface CarouselNextProps extends React.ComponentProps<typeof Button> {}

export default function CarouselNext({
  className,
  variant = "outline",
  size = "icon-sm",
  ...props
}: CarouselNextProps) {
  const { orientation, scrollNext, canScrollNext } = useCarousel();

  return (
    <Button
      data-slot="carousel-next"
      variant={variant}
      size={size}
      className={cn(
        "absolute touch-manipulation rounded-full",
        orientation === "horizontal"
          ? "inset-y-0 -right-12 my-auto"
          : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90",
        className,
      )}
      disabled={!canScrollNext}
      onClick={scrollNext}
      {...props}
    >
      <IconChevronRight />
      <span className="sr-only">Next slide</span>
    </Button>
  );
}
