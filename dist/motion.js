import { animate, hover, inView, press } from "motion";

window.cinevyneMotionBundleStarted = true;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const wired = new WeakSet();

function refresh() {
  if (reduceMotion) return;
  document.querySelectorAll(".movie-card, .search-result").forEach((card) => {
    if (wired.has(card)) return;
    wired.add(card);
    hover(card, (element) => {
      animate(
        element,
        { y: -7, scale: 1.018 },
        { type: "spring", stiffness: 390, damping: 28 },
      );
      return () =>
        animate(
          element,
          { y: 0, scale: 1 },
          { type: "spring", stiffness: 420, damping: 32 },
        );
    });
    press(card, (element) => {
      animate(
        element,
        { scale: 0.975 },
        { type: "spring", stiffness: 650, damping: 34 },
      );
      return () =>
        animate(
          element,
          { scale: 1 },
          { type: "spring", stiffness: 520, damping: 30 },
        );
    });
  });
  document.querySelectorAll(".shelf").forEach((shelf) => {
    if (wired.has(shelf)) return;
    wired.add(shelf);
    inView(
      shelf,
      () =>
        animate(
          shelf,
          { opacity: [0.35, 1], y: [28, 0] },
          { duration: 0.55, ease: "easeOut" },
        ),
      { amount: 0.12 },
    );
  });
}

window.cinevyneMotion = {
  refresh,
  openDetail(element) {
    if (!reduceMotion)
      animate(
        element,
        { opacity: [0, 1], scale: [1.018, 1] },
        { duration: 0.45, ease: "easeOut" },
      );
  },
  pulse(element) {
    if (!reduceMotion)
      animate(
        element,
        { scale: [1, 1.06, 1] },
        { type: "spring", stiffness: 480, damping: 24 },
      );
  },
};
document.documentElement.dataset.motion = "ready";

addEventListener("cinevyne:refresh", refresh);
refresh();
