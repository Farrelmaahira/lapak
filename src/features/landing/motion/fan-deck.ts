import { gsap } from "./gsap";

/** Tugas agent awalnya satu tumpukan, lalu terbagi satu per satu saat digulir. */
export default function fanDeck() {
  const deck = document.querySelector<HTMLElement>("[data-deck]");
  if (!deck) return;
  const cards = gsap.utils.toArray<HTMLElement>("[data-deck-card]", deck);
  gsap.from(cards, {
    y: (index) => -index * 150,
    rotate: (index) => index * 2.5,
    ease: "none",
    scrollTrigger: {
      trigger: deck,
      start: "top 85%",
      end: "top 25%",
      scrub: 0.5,
    },
  });
  gsap.set(cards, {
    position: "relative",
    zIndex: (index) => cards.length - index,
  });
}
