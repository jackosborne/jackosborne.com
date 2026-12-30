const fs = require("fs");
const path = require("path");

const projectRoot = path.resolve(__dirname, "../..");
const read = (relativePath) =>
  fs.readFileSync(path.join(projectRoot, relativePath), "utf8");

const sources = {
  toc: read("src/_includes/partials/table-of-contents.html"),
  floating: read("src/_includes/partials/floating-bar.html"),
  tokens: read("src/_/css/tokens.css"),
  shared: read("src/_/css/style.css"),
  pattern: read("src/_/css/pattern-library.css"),
  layout: read("src/_includes/layouts/pattern-library.html"),
  homepage: read("src/_includes/layouts/index.html"),
  patternScript: read("src/_/js/pattern-library.js"),
};

const required = [
  ["shared", "scroll-margin-top: var(--anchor-offset);"],
  ["layout", "scroll-margin-top: var(--anchor-offset);"],
  ["toc", "macro tableOfContents("],
  ["toc", 'class="toc__list"'],
  ["shared", ".toc .toc__list"],
  ["layout", "{{ tableOfContents(["],
  ["floating", "macro floatingBar("],
  ["floating", "floating-bar__inner"],
  ["shared", ".floating-bar__button--primary"],
  ["shared", "padding: var(--floating-control-button-padding);"],
  ["layout", "id=\"floating-controls\""],
  ["layout", "{% call floatingBar("],
  ["tokens", "--focus-ring-width: 2px;"],
  ["tokens", "--focus-ring-offset: 3px;"],
  ["tokens", "--link-decoration-thickness: 1px;"],
  ["tokens", "--link-underline-offset: 0.14em;"],
  ["shared", "outline: var(--focus-ring-width) solid var(--color-focus);"],
  ["shared", "outline-offset: var(--focus-ring-offset);"],
  ["shared", "text-decoration-thickness: var(--link-decoration-thickness);"],
  ["shared", "text-underline-offset: var(--link-underline-offset);"],
  ["shared", "text-decoration-color: var(--color-link-visited);"],
  ["shared", ":is(button, input, textarea, select):disabled"],
  ["shared", ".prose table,"],
  ["shared", ".data-table"],
  ["shared", ".prose figure.img"],
  ["pattern", ".pattern-state-focus"],
  ["pattern", "outline: var(--focus-ring-width) solid var(--color-focus);"],
  ["pattern", "text-decoration-color: var(--color-link-visited);"],
  ["layout", "id=\"accessibility\""],
  ["layout", "<table class=\"data-table\">"],
  ["layout", "<figure class=\"img"],
  ["layout", "{{ pageIntro("],
  ["layout", "data-project-code"],
  ["patternScript", 'preview.querySelector(".work-card").outerHTML'],
  ["layout", "data-motion-status"],
  ["layout", "outline: var(--focus-ring-width) solid var(--color-focus);"],
  ["layout", "text-decoration-color: var(--color-link-visited);"],
  ["layout", "@media (prefers-reduced-motion: reduce)"],
  ["layout", "data-pattern-theme-switcher"],
  ["layout", "data-pattern-color-preview"],
];

required.push(
  ["patternScript", "(prefers-color-scheme: dark)"],
  ["patternScript", "colorThemeOverridden"],
  ["patternScript", "applyColorTheme"],
);

// Homepage cards and the Pattern Library stage specimens share one partial,
// fed by src/_data/work.js.
const cardInclude = '{% include "partials/work-card.html" %}';
sources.card = read("src/_includes/partials/work-card.html");
required.push(
  ["homepage", cardInclude],
  ["layout", cardInclude],
  ["card", 'href="{{ study.url }}"'],
  ["card", 'aria-label="{{ label }}"'],
  ["card", 'class="work-card__media" aria-hidden="true"'],
  ["card", "{% cardImage "],
  ["card", 'class="work-card__text"><h3>'],
  ["card", 'class="work-card__composition"'],
);
for (const [stage, url, modifier] of [
  ["phone", "/work/foursquare/labs/hypertrending/", "single-phone"],
  ["laptop", "/work/foursquare/swarm/website/", "wide-browser"],
  ["split", "/work/freelance/savewise/", "split-stage"],
]) {
  required.push(
    ["layout", `data-pattern-project-stage="${stage}"`],
    ["layout", `workStudy("${url}")`],
    ["card", `<a class="work-card work-card--${modifier}`],
  );
}

const missing = required.filter(([source, fragment]) =>
  !sources[source].includes(fragment),
);

const forbidden = [
  ["pattern", /\.pattern-(?:index|kicker)\b/],
  ["layout", /work-card__stage/],
  ["card", /work-card--disabled|work-card__mock--placeholder/],
  ["pattern", /\.pattern-table\s*\{/],
  ["pattern", /\.pattern-figure\b/],
  ["pattern", /\.pattern-type-(?:hero|section|supporting|utility)\b/],
  ["pattern", /outline:\s*2px\s+solid\s+var\(--color-focus\)/],
];

const violations = forbidden.filter(([source, pattern]) =>
  pattern.test(sources[source]),
);

if (missing.length || violations.length) {
  console.error("Pattern-library production contracts are out of sync.");
  missing.forEach(([source, fragment]) =>
    console.error(`Missing from ${source}: ${fragment}`),
  );
  violations.forEach(([source, pattern]) =>
    console.error(`Pattern-only duplicate found in ${source}: ${pattern}`),
  );
  process.exit(1);
}

console.log("Pattern-library production contracts are synchronized.");
