"use client";

import useEmblaCarousel from "embla-carousel-react";
import * as React from "react";
import { type CarouselOptionsProps } from "./carousel-types";

type CarouselContextProps = {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0];
  api: ReturnType<typeof useEmblaCarousel>[1];
  scrollPrev: () => void;
  scrollNext: () => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
} & CarouselOptionsProps;

const CarouselContext = React.createContext<CarouselContextProps | null>(null);

export default CarouselContext;
