import { useEffect } from "react";
import fanDeck from "../motion/fan-deck";
import { gsap } from "../motion/gsap";
import idleLoops from "../motion/idle-loops";
import revealContent from "../motion/reveal-content";
import scrollDepth from "../motion/scroll-depth";
import scrubWorkflow from "../motion/scrub-workflow";
import startSmoothScroll from "../motion/start-smooth-scroll";
import trackHeader from "../motion/track-header";

/** Memasang semua gerak landing dan melepasnya saat halaman ditinggalkan. */
export default function useLandingMotion() {
  useEffect(() => {
    // Di luar media query: tautan menu butuh Lenis, dan Lenis sudah menghormati reduced motion.
    const stopScroll = startSmoothScroll();
    const stopHeader = trackHeader();
    const media = gsap.matchMedia();
    // "rotated" dan "isWide" ikut didaftarkan supaya panggung diukur ulang saat layarnya berubah.
    const queries = {
      canMove: "(prefers-reduced-motion: no-preference)",
      rotated: "(orientation: landscape)",
      isWide: "(min-width: 1024px)",
      // HP rebahan terlalu pendek untuk panggung, jadi langkahnya tetap berurutan ke bawah.
      isTall: "(min-height: 30rem)",
    };
    media.add(queries, ({ conditions }) => {
      if (!conditions?.canMove) return;
      // Panggung cara kerja mengubah tinggi halaman, jadi harus dipasang lebih dulu.
      const stopWorkflow = conditions.isTall ? scrubWorkflow() : undefined;
      revealContent();
      scrollDepth();
      fanDeck();
      idleLoops();
      return stopWorkflow;
    });
    return () => {
      media.revert();
      stopHeader?.();
      stopScroll();
    };
  }, []);
}
