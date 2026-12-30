// Marks the section being read in the table of contents. A section becomes
// current once its top passes a line 30% down the viewport. The line stops at
// 240px so that short sections still get their turn on very tall screens.
(() => {
  const toc = document.querySelector("[data-toc]");
  if (!toc) return;

  const entries = [...toc.querySelectorAll('a[href^="#"]')]
    .map((link) => ({ link, section: document.getElementById(link.hash.slice(1)) }))
    .filter(({ section }) => section);
  if (!entries.length) return;

  const findCurrent = () => {
    const { scrollHeight } = document.documentElement;
    const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= scrollHeight - 2;
    // The last section may be too short to ever reach the line.
    if (atEnd) return entries.at(-1);

    const top = ({ section }) => section.getBoundingClientRect().top;
    const line = Math.min(window.innerHeight * 0.3, 240);
    const passed = entries.filter((entry) => top(entry) <= line);
    if (passed.length) return passed.at(-1);
    // Above the first section, mark it only once it is on screen.
    return top(entries[0]) < window.innerHeight ? entries[0] : null;
  };

  let current = null;
  const update = () => {
    const next = findCurrent();
    if (next === current) return;
    current?.link.removeAttribute("aria-current");
    next?.link.setAttribute("aria-current", "true");
    current = next;
  };

  let queued = false;
  const queueUpdate = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      update();
    });
  };

  window.addEventListener("scroll", queueUpdate, { passive: true });
  window.addEventListener("resize", queueUpdate);
  window.addEventListener("load", queueUpdate);
  update();
})();
