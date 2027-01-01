export default function startThemeTransition(
  apply: () => void,
  origin: { clientX: number; clientY: number },
) {
  if (!document.startViewTransition) return apply();

  const { style } = document.documentElement;
  style.setProperty("--x", `${origin.clientX}px`);
  style.setProperty("--y", `${origin.clientY}px`);
  document.startViewTransition(apply);
}
