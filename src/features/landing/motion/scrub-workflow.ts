import { gsap, ScrollTrigger } from "./gsap";

const PARTS = "[data-slip], [data-bill], [data-part], [data-decide]";

/** Panggung tiga langkah: tertahan di layar, langkah dan layar ponselnya berganti mengikuti gulir. */
export default function scrubWorkflow() {
  const section = document.querySelector<HTMLElement>("[data-workflow]");
  if (!section) return;
  section.dataset.live = "";

  const steps = [...section.querySelectorAll<HTMLElement>("[data-step]")];
  let active = -1;
  const show = (index: number) => {
    if (index === active) return;
    active = index;
    steps.forEach((step, order) =>
      step.toggleAttribute("data-active", order === index),
    );
    gsap.fromTo(
      steps[index].querySelectorAll(PARTS),
      { y: 28, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.7,
        ease: "expo.out",
        stagger: 0.07,
        delay: 0.15,
        overwrite: true,
        clearProps: "all",
      },
    );
  };

  show(0);
  ScrollTrigger.create({
    trigger: section,
    start: "top top",
    end: "bottom bottom",
    onUpdate: ({ progress }) =>
      show(Math.min(steps.length - 1, Math.floor(progress * steps.length))),
  });
  return () => {
    delete section.dataset.live;
    steps.forEach((step) => step.removeAttribute("data-active"));
    gsap.set(section.querySelectorAll(PARTS), { clearProps: "all" });
  };
}
