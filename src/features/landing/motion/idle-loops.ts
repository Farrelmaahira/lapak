import { gsap } from "./gsap";

/** Pil jualan di hero mengambang pelan saat pengunjung diam. Berhenti di luar layar. */
export default function idleLoops() {
  gsap.to("[data-idle]", {
    y: -12,
    duration: 2.2,
    ease: "sine.inOut",
    stagger: { each: 0.7, repeat: -1, yoyo: true },
    scrollTrigger: {
      trigger: "#beranda",
      start: "top bottom",
      end: "bottom top",
      toggleActions: "play pause resume pause",
    },
  });
}
