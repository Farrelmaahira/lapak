"use client";

import * as React from "react";
import cn from "@/lib/cn";
import useCarousel from "./use-carousel";

interface CarouselContentProps extends React.ComponentProps<"div"> {}

export default function CarouselContent({ className, ...props }: CarouselContentProps) {
  const { carouselRef, orientation } = useCarousel();

  return (
    <div ref={carouselRef} className="overflow-hidden" data-slot="carousel-content">
      <div
        className={cn("flex", orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col", className)}
        {...props}
      />
    </div>
  );
}
