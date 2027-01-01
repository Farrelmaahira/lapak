import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./gsap";

/** Satu Lenis untuk halaman ini, digerakkan oleh ticker GSAP supaya jamnya sama. */
export default function startSmoothScroll() {
  const lenis = new Lenis({ anchors: true });
  const tick = (seconds: number) => lenis.raf(seconds * 1000);
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(tick);
    gsap.ticker.lagSmoothing(500, 33);
    lenis.destroy();
  };
}
