const fs = require("fs");
const path = require("path");

const projectRoot = path.resolve(__dirname, "../..");
const read = (relativePath) =>
  fs.readFileSync(path.join(projectRoot, relativePath), "utf8");

const sources = {
  floating: read("src/_includes/partials/floating-bar.html"),
  tokens: read("src/_/css/tokens.css"),
  shared: read("src/_/css/style.css"),
  pattern: read("src/_/css/pattern-library.css"),
  layout: read("src/_includes/layouts/pattern-library.html"),
  homepage: read("src/_includes/layouts/index.html"),
  patternScript: read("src/_/js/pattern-library.js"),
};

const required = [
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
  ["pattern", "text-underline-offset: var(--link-underline-offset);"],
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

for (const [stage, project, modifier] of [
  ["phone", "hypertrending", "single-phone"],
  ["laptop", "website", "wide-browser"],
  ["split", "savewise", "split-stage"],
]) {
  const partial = `partials/project-${project}.html`;
  const include = `{% include "${partial}" %}`;
  sources[project] = read(`src/_includes/${partial}`);
  required.push(
    ["homepage", include],
    ["layout", include],
    ["layout", `data-pattern-project-stage="${stage}"`],
    [project, `<a class="work-card work-card--${modifier}`],
    [project, 'href="/work/'],
    [project, 'class="work-card__surface"'],
    [project, 'class="work-card__media" aria-hidden="true"'],
    [project, "{% cardImage "],
    [project, '<div class="work-card__caption"><h3 class="work-card__title">'],
    [project, '<p class="work-card__summary">'],
  );
}
required.push(["savewise", 'class="work-card__composition"']);

const missing = required.filter(([source, fragment]) =>
  !sources[source].includes(fragment),
);

const forbidden = [
  ["layout", /work-card__stage/],
  ...["hypertrending", "website", "savewise"].map((project) =>
    [project, /work-card--disabled|work-card__mock--placeholder/],
  ),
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
