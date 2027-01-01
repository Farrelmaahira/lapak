import { gsap, SplitText } from "./gsap";

/** Judul naik per baris, orang muncul dari balik meja, nota ditaruh. */
export default function revealContent() {
  const once = (trigger: Element, start = "top 82%") => ({
    trigger,
    start,
    once: true,
  });

  gsap.utils.toArray<HTMLElement>("[data-split]").forEach((heading) => {
    SplitText.create(heading, {
      type: "lines",
      mask: "lines",
      linesClass: "split-line",
      autoSplit: true,
      onSplit: ({ lines }) =>
        gsap.from(lines, {
          yPercent: 110,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: once(heading, "top 88%"),
        }),
    });
  });

  gsap.utils.toArray<HTMLElement>("[data-highlight]").forEach((block) => {
    gsap.from(block, {
      scaleX: 0,
      transformOrigin: "0% 50%",
      duration: 0.8,
      ease: "expo.out",
      scrollTrigger: once(block, "top 92%"),
    });
  });

  gsap.utils.toArray<HTMLElement>("[data-counter]").forEach((counter) => {
    gsap.from(counter.querySelector(":scope img[src*='peeps']"), {
      yPercent: 100,
      duration: 1.1,
      ease: "expo.out",
      scrollTrigger: once(counter, "top 62%"),
    });
  });

  gsap.utils.toArray<HTMLElement>("[data-settle]").forEach((paper) => {
    gsap.from(paper, {
      y: 70,
      rotate: 2.5,
      autoAlpha: 0,
      duration: 1,
      ease: "expo.out",
      scrollTrigger: once(paper, "top 90%"),
    });
  });

  gsap.from("[data-reason-step]", {
    x: 40,
    autoAlpha: 0,
    duration: 0.8,
    ease: "expo.out",
    stagger: 0.07,
    scrollTrigger: {
      trigger: "[data-reason-step]",
      start: "top 88%",
      once: true,
    },
  });
}
