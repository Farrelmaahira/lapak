import { gsap } from "./gsap";

/** Kedalaman saat digulir: foto bergeser di dalam bingkainya, piring berputar, tangan di hero mendekat. */
export default function scrollDepth() {
  const along = (trigger: Element) => ({
    trigger,
    start: "top bottom",
    end: "bottom top",
    scrub: true,
  });

  gsap.utils.toArray<HTMLElement>("[data-photo]").forEach((photo) => {
    // Panel cara kerja menempel di layar, fotonya tidak perlu digeser.
    if (photo.closest("[data-panel]")) return;
    gsap.fromTo(
      photo,
      { yPercent: -6, scale: 1.14 },
      {
        yPercent: 6,
        scale: 1.14,
        ease: "none",
        scrollTrigger: along(photo.parentElement ?? photo),
      },
    );
  });

  gsap.utils.toArray<HTMLElement>("[data-spin]").forEach((dish, index) => {
    const turn = Number(dish.dataset.spin) * (index % 2 === 0 ? 1 : -1);
    gsap.fromTo(
      dish,
      { rotate: -turn },
      {
        rotate: turn,
        ease: "none",
        scrollTrigger: along(
          dish.closest("#beranda") ?? dish.parentElement ?? dish,
        ),
      },
    );
  });

  const leaving = {
    trigger: "#beranda",
    start: "top top",
    end: "bottom top",
    scrub: 0.4,
  };
  gsap.to("[data-hand]", {
    scale: 1.16,
    transformOrigin: "100% 60%",
    ease: "none",
    scrollTrigger: leaving,
  });
}
