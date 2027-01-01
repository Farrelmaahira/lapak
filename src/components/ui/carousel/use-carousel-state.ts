"use client";

import * as React from "react";
import useEmblaCarousel from "embla-carousel-react";
import { type CarouselOptionsProps } from "./carousel-types";

export default function useCarouselState({ orientation, opts, plugins }: CarouselOptionsProps) {
  const [carouselRef, api] = useEmblaCarousel(
    {
      ...opts,
      axis: orientation === "horizontal" ? "x" : "y",
    },
    plugins,
  );
  const subscribe = React.useCallback(
    (onChange: () => void) => {
      if (!api) return () => {};
      api.on("reInit", onChange);
      api.on("select", onChange);
      return () => {
        api.off("reInit", onChange);
        api.off("select", onChange);
      };
    },
    [api],
  );
  const canScrollPrev = React.useSyncExternalStore(
    subscribe,
    () => api?.canScrollPrev() ?? false,
    () => false,
  );
  const canScrollNext = React.useSyncExternalStore(
    subscribe,
    () => api?.canScrollNext() ?? false,
    () => false,
  );

  const scrollPrev = React.useCallback(() => {
    api?.scrollPrev();
  }, [api]);

  const scrollNext = React.useCallback(() => {
    api?.scrollNext();
  }, [api]);

  return { carouselRef, api, scrollPrev, scrollNext, canScrollPrev, canScrollNext };
}
