document.addEventListener("DOMContentLoaded", function () {
  const containers = document.querySelectorAll(".animate");
  // Only hover-capable pointers reveal the drawing. Reduced motion reveals it
  // at once instead of drawing the strokes.
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  containers.forEach((container) => {
    const paths = container.querySelectorAll("svg path");

    function hidePaths() {
      paths.forEach((path) => {
        const length = path.getTotalLength();
        path.style.transition = "none";
        path.style.strokeDasharray = `${length} ${length}`;
        path.style.strokeDashoffset = length;
      });
    }

    container.addEventListener("mouseenter", () => {
      if (!canHover.matches) return;
      paths.forEach((path) => {
        path.style.transition = reducedMotion.matches
          ? "none"
          : "stroke-dashoffset 2.5s ease-in-out";
        path.style.strokeDashoffset = "0";
      });
    });

    container.addEventListener("mouseleave", hidePaths);

    hidePaths();
  });
});
