import { ScrollTrigger } from "./gsap";

/** Navbar bening di puncak, menyingkir saat turun, kembali saat naik. */
export default function trackHeader() {
  const header = document.querySelector<HTMLElement>("[data-header]");
  if (!header) return;
  const hero = document.querySelector("#beranda");
  const update = ({ direction, scroll }: ScrollTrigger) => {
    header.dataset.state =
      scroll() < 24 ? "top" : direction > 0 ? "hidden" : "shown";
    header.toggleAttribute(
      "data-over-hero",
      (hero?.getBoundingClientRect().bottom ?? 0) > header.offsetHeight,
    );
  };
  const trigger = ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: update,
    onRefresh: update,
  });
  return () => trigger.kill();
}
