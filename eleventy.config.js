const { feedPlugin } = require("@11ty/eleventy-plugin-rss");
const htmlmin = require("html-minifier-terser");
const pluginSitemap = require("@quasibit/eleventy-plugin-sitemap");
const Image = require("@11ty/eleventy-img");
const { parseDocument } = require("htmlparser2");
const fs = require("fs");
const path = require("path");
const { socialPreviewUrl, writeSocialPreviews } = require("./scripts/social-preview");

/* ------------------------------------------------------
   🧠 Define helper functions OUTSIDE module.exports
------------------------------------------------------ */
function isRemoteUrl(value) {
  return typeof value === "string" && /^https?:\/\//i.test(value);
}

function imageSrc(value) {
  if (typeof value !== "string" || value.length === 0) {
    return value;
  }

  if (isRemoteUrl(value)) {
    return value;
  }

  if (value.startsWith("./")) {
    return value.replace(/^\.\//, "/");
  }

  return value;
}

function localImagePath(value) {
  if (typeof value !== "string" || value.length === 0 || isRemoteUrl(value)) {
    return value;
  }

  if (value.startsWith("/_/")) {
    return path.join("src", value.slice(1));
  }

  return value;
}

function isImageFile(file) {
  return fs.statSync(file, { throwIfNoEntry: false })?.isFile();
}

function projectImageSources(src) {
  const fallback = localImagePath(src);
  if (!/^(?:src)?\/_\/images\/work\/(?:[^/]+\/)+(?:content|highlights|card)\/[^/]+$/.test(src)) {
    return { fallback };
  }

  const directory = path.dirname(fallback);
  const filename = path.basename(fallback);
  const light = path.join(directory, "light", filename);
  const dark = path.join(directory, "dark", filename);

  if (!isImageFile(light)) return { fallback };
  return { fallback: light, dark: isImageFile(dark) ? dark : undefined };
}

async function generateResponsiveImage(src, options, attributes) {
  const { fallback, dark } = projectImageSources(src);
  const metadata = await Image(fallback, options);
  const html = Image.generateHTML(metadata, attributes);
  if (!dark) return html;

  const darkMetadata = await Image(dark, options);
  const darkSources = Object.values(darkMetadata)
    .filter((entries) => entries.length)
    .map((entries) => {
      const { sourceType, width, height } = entries[entries.length - 1];
      const srcset = entries.map((entry) => entry.srcset).join(", ");
      return `<source media="(prefers-color-scheme: dark)" type="${sourceType}" srcset="${srcset}" sizes="${attributes.sizes}" width="${width}" height="${height}">`;
    })
    .join("");

  return html.startsWith("<picture>")
    ? html.replace("<picture>", `<picture>${darkSources}`)
    : `<picture>${darkSources}${html}</picture>`;
}

const responsiveImageProfiles = {
  phone: [240, 480, 720, 960],
  watch: [240, 480, 720, 960, 1296],
  wide: [480, 960, 1440, 2160],
  reading: [160, 320, 480, 660],
  thumb: [160, 320],
  about: [480, 888, 1332, 1776],
  pechakucha: [400, 800, 1200, 1310],
  tickets: [320, 640, 960],
  blog: [320, 640, 940],
  "blog-png": [320, 640, 940],
};

const responsiveImageFormats = {
  tickets: ["webp", "jpeg"],
  blog: ["webp", "jpeg"],
};

const projectContentImageProfiles = {
  1: {
    widths: [480, 960, 1440],
    sizes:
      "(min-width: 1140px) min(calc((100vw - 202px) / 2), 655px), (min-width: 1024px) calc(100vw - 192px), calc(100vw - 64px)",
  },
  2: {
    widths: [320, 640],
    sizes:
      "(min-width: 1140px) min(calc((100vw - 222px) / 4), 322.5px), (min-width: 1024px) calc((100vw - 202px) / 2), calc((100vw - 74px) / 2)",
  },
  3: {
    widths: [240, 480],
    sizes:
      "(min-width: 1140px) min(calc((100vw - 242px) / 6), 211.667px), (min-width: 1024px) calc((100vw - 212px) / 3), calc((100vw - 84px) / 3)",
  },
  4: {
    widths: [180, 360],
    sizes:
      "(min-width: 1140px) min(calc((100vw - 262px) / 8), 156.25px), (min-width: 1024px) calc((100vw - 222px) / 4), calc((100vw - 94px) / 4)",
  },
};

function hasClass(node, className) {
  return (` ${node.attribs?.class || ""} `).includes(` ${className} `);
}

function walkNodes(node, callback) {
  callback(node);
  for (const child of node.children || []) {
    walkNodes(child, callback);
  }
}

function projectContentProfile(node) {
  let ancestor = node.parent;

  while (ancestor) {
    if (hasClass(ancestor, "multi")) {
      if (!hasClass(ancestor, "row")) return projectContentImageProfiles[1];

      let imageCount = 0;
      walkNodes(ancestor, (child) => {
        if (child.type === "tag" && child.name === "img") imageCount += 1;
      });

      return projectContentImageProfiles[Math.min(imageCount, 4)] ||
        projectContentImageProfiles[1];
    }

    ancestor = ancestor.parent;
  }

  return projectContentImageProfiles[1];
}

async function projectContentImages(content = "") {
  const document = parseDocument(content, {
    decodeEntities: true,
    withEndIndices: true,
    withStartIndices: true,
  });
  const images = [];

  walkNodes(document, (node) => {
    const src = node.attribs?.src;
    if (
      node.type === "tag" &&
      node.name === "img" &&
      typeof src === "string" &&
      src.startsWith("/_/images/work/") &&
      src.includes("/content/")
    ) {
      images.push(node);
    }
  });

  const replacements = await Promise.all(
    images.map(async (node) => {
      let profile = projectContentProfile(node);
      let ancestor = node.parent;
      let isBreakout = false;
      let isWide = false;
      while (ancestor) {
        if (hasClass(ancestor, "breakout")) isBreakout = true;
        if (hasClass(ancestor, "wide")) isWide = true;
        ancestor = ancestor.parent;
      }
      if (isBreakout || isWide) {
        const columns = Number(Object.keys(projectContentImageProfiles).find(
          (key) => projectContentImageProfiles[key] === profile
        )) || 1;
        const gaps = (columns - 1) * 10;
        profile = {
          widths: columns === 1 ? [480, 960, 1440, 2160] : [320, 640, 960],
          sizes: !isBreakout
            ? `(min-width: 1024px) ${(960 - gaps) / columns}px, calc((100vw - ${64 + gaps}px) / ${columns})`
            : `(min-width: 1512px) ${(1320 - gaps) / columns}px, (min-width: 1280px) calc((100vw - ${192 + gaps}px) / ${columns}), calc((100vw - ${64 + gaps}px) / ${columns})`,
        };
      }
      const html = await generateResponsiveImage(node.attribs.src, {
        widths: profile.widths,
        // Case-study body images do not need lossless PNG fallbacks. WebP is
        // preferred, with progressive JPEG as the broadly compatible fallback.
        // Eleventy Image retains WebP-only output for the small subset of
        // sources whose alpha channel is meaningful.
        formats: ["webp", "jpeg"],
        outputDir: "./_site/_/images/generated/",
        urlPath: "/_/images/generated/",
        sharpWebpOptions: { quality: 88 },
        sharpPngOptions: {
          compressionLevel: 9,
          adaptiveFiltering: true,
        },
        sharpJpegOptions: {
          quality: 88,
          progressive: true,
        },
      }, {
        alt: node.attribs.alt || "",
        sizes: profile.sizes,
        loading: "lazy",
        decoding: "async",
      });

      return {
        start: node.startIndex,
        end: node.endIndex + 1,
        html,
      };
    }),
  );

  return replacements
    .sort((a, b) => b.start - a.start)
    .reduce(
      (html, replacement) =>
        html.slice(0, replacement.start) +
        replacement.html +
        html.slice(replacement.end),
      content,
    );
}

async function responsiveImage(src, alt, sizes, profile = "phone") {
  return generateResponsiveImage(src, {
    widths: responsiveImageProfiles[profile] || responsiveImageProfiles.phone,
    formats: responsiveImageFormats[profile] || ["webp", "png"],
    outputDir: "./_site/_/images/generated/",
    urlPath: "/_/images/generated/",
    sharpWebpOptions: {
      quality: 88,
    },
    sharpPngOptions: {
      compressionLevel: 9,
      adaptiveFiltering: true,
    },
    sharpJpegOptions: {
      quality: 88,
      progressive: true,
    },
  }, {
    alt,
    sizes,
    loading: "lazy",
    decoding: "async",
  });
}

async function responsiveBannerImage(src, alt, index = 0) {
  const frameIndex = Number(index);
  const metadata = await Image(localImagePath(src), {
    widths: [640, 1280, 1920, 2560],
    formats: ["webp", "png"],
    outputDir: "./_site/_/images/generated/",
    urlPath: "/_/images/generated/",
    sharpWebpOptions: {
      quality: 88,
    },
    sharpPngOptions: {
      compressionLevel: 9,
      adaptiveFiltering: true,
    },
  });
  const attributes = {
    alt,
    sizes:
      "(min-width: 1512px) 902px, (min-width: 1024px) calc(80vw - 153.6px), calc(80vw - 51.2px)",
    loading: frameIndex < 3 ? "eager" : "lazy",
    decoding: "async",
  };

  if (frameIndex === 0) {
    attributes.class = "first-image active";
    attributes.fetchpriority = "high";
  }

  return Image.generateHTML(metadata, attributes);
}

/* ------------------------------------------------------
   🚀 Eleventy configuration
------------------------------------------------------ */
module.exports = function (eleventyConfig) {
  // Create a helpful production flag
  const isProduction = process.env.NODE_ENV === "production";

  // Passthrough copy for static assets
  eleventyConfig.addPassthroughCopy("./src/_/css/");
  eleventyConfig.addPassthroughCopy("./src/_/images/");
  eleventyConfig.addPassthroughCopy("./src/_/js/");
  eleventyConfig.addPassthroughCopy("./src/_/fonts/");
  eleventyConfig.addPassthroughCopy("src/**/*.mp3");
  eleventyConfig.addPassthroughCopy("src/**/*.{pdf,mp4,m4v,mov,webm,ogv,m4a,aac,ogg,wav,flac}");
  eleventyConfig.addPassthroughCopy(
    "src/blog/**/*.{avif,gif,ico,jpg,jpeg,png,svg,webp}",
  );
  eleventyConfig.addPassthroughCopy({
    "src/_data/checkins/enriched_checkins.json": "data/enriched_checkins.json",
  });
  eleventyConfig.addPassthroughCopy({
    "src/_data/checkins/icon_map.json": "data/icon_map.json",
  });
  eleventyConfig.addPassthroughCopy({
    "src/_data/checkins/venues_grouped.json": "data/venues_grouped.json",
  });
  eleventyConfig.addPassthroughCopy({
    "src/_data/checkins/venues.geojson": "data/venues.geojson",
  });
  eleventyConfig.addPassthroughCopy({ "./src/robots.txt": "./robots.txt" });
  eleventyConfig.addPassthroughCopy({ "./src/humans.txt": "./humans.txt" });
  eleventyConfig.addPassthroughCopy({ "./src/CNAME": "./CNAME" });

  // Writing/blog posts, sort by year, newest first
  eleventyConfig.addCollection("writing", (collectionApi) => {
    return collectionApi
      .getFilteredByTag("blog")
      .filter(
        (item) =>
          item.data.eleventyExcludeFromCollections !== true &&
          item.data.eleventyExcludeFromCollections !== "true",
      )
      .sort((a, b) => b.date - a.date);
  });

  eleventyConfig.addNunjucksFilter("newerWriting", (items = [], currentUrl) => {
    const index = items.findIndex((item) => item.url === currentUrl);
    return index > 0 ? items[index - 1] : null;
  });

  eleventyConfig.addNunjucksFilter("olderWriting", (items = [], currentUrl) => {
    const index = items.findIndex((item) => item.url === currentUrl);
    return index >= 0 && index < items.length - 1 ? items[index + 1] : null;
  });

  // One study from src/_data/work.js by URL (used by Pattern Library specimens).
  eleventyConfig.addNunjucksFilter("workStudy", (studies = [], url) =>
    studies.find((study) => study.url === url) || null,
  );

  // "More from <product>" at the end of a case study: the other studies in
  // its homepage group, in the order of src/_data/work.js. A study that isn't
  // in the list uses its front-matter product to find a group.
  eleventyConfig.addNunjucksFilter("workMore", (list = [], currentUrl, pages = [], fallbackProduct) => {
    const current = list.find((entry) => entry.url === currentUrl);
    const product = current ? current.product : fallbackProduct;
    const items = list
      .filter((entry) => product && entry.product === product && entry.url !== currentUrl)
      .map((entry) => {
        const match = pages.find((item) => item.url === entry.url);
        return match
          ? {
              url: entry.url,
              title: match.data.title,
              description: match.data.metaDesc,
              card: entry.card,
            }
          : null;
      })
      .filter(Boolean);
    return { product, items };
  });

  eleventyConfig.addNunjucksFilter("readingTime", (value = "") => {
    const words = String(value)
      .replace(/<[^>]*>/g, " ")
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 200));
  });

  // Blog post age warning for user
  eleventyConfig.addNunjucksFilter("yearsOld", (date) => {
    if (!date) return 0;

    const d = new Date(date);
    if (Number.isNaN(d.getTime())) return 0;

    const now = new Date();

    let years = now.getFullYear() - d.getFullYear();

    // If we haven't reached the anniversary yet this year, subtract 1
    const hasHadAnniversaryThisYear =
      now.getMonth() > d.getMonth() ||
      (now.getMonth() === d.getMonth() && now.getDate() >= d.getDate());

    if (!hasHadAnniversaryThisYear) years -= 1;

    return Math.max(0, years);
  });

  // Add Date Filter
  eleventyConfig.addNunjucksFilter(
    "date",
    require("./src/filters/nunjucks-dayjs-filter"),
  );
  // Case-study link previews: 1200 × 630 versions of each study's socialImage,
  // written after the build (see scripts/social-preview.js).
  eleventyConfig.addNunjucksFilter("socialPreview", socialPreviewUrl);

  // Team lists: Jack first, then product, engineering management, design and
  // writing partners, then engineers by discipline; surname order within each.
  const TEAM_ORDER = [
    [/^Jack Osborne$/, null],
    [null, /product manager|ceo/i],
    [null, /engineering manager/i],
    [null, /designer|writer|illustrator/i],
    [null, /android/i],
    [null, /ios/i],
    [null, /frontend/i],
    [null, /backend/i],
  ];
  const teamRank = (person) => {
    const name = person.name || String(person);
    const role = person.role || "";
    const i = TEAM_ORDER.findIndex(([n, r]) => (n ? n.test(name) : r.test(role)));
    return i === -1 ? TEAM_ORDER.length : i;
  };
  const surname = (person) => (person.name || String(person)).split(" ").slice(-1)[0];
  eleventyConfig.addNunjucksFilter("teamOrder", (team = []) =>
    [...team].sort((a, b) => teamRank(a) - teamRank(b) || surname(a).localeCompare(surname(b))),
  );
  eleventyConfig.on("eleventy.after", ({ dir }) => writeSocialPreviews(dir.output));

  eleventyConfig.addNunjucksFilter("imageSrc", imageSrc);
  eleventyConfig.addNunjucksFilter("highlightImageSrc", (value) => {
    const src = typeof value === "string" ? value.trim() : "";
    if (!src) return "";
    if (isRemoteUrl(src)) return src;
    if (src.endsWith("/")) return "";

    const { fallback } = projectImageSources(src);
    const file = fs.statSync(fallback, { throwIfNoEntry: false });
    if (file) return file.isFile() ? src : "";
    return isProduction ? src : "";
  });
  eleventyConfig.addNunjucksFilter("assetPath", (value) => {
    if (isProduction || typeof value !== "string") return value;
    return value.replace(/\.min\.(css|js)$/i, ".$1");
  });

  eleventyConfig.addShortcode("year", () => `${new Date().getFullYear()}`);

  eleventyConfig.addNunjucksAsyncShortcode(
    "cardImage",
    responsiveImage,
  );
  eleventyConfig.addNunjucksAsyncShortcode(
    "responsiveImage",
    responsiveImage,
  );
  eleventyConfig.addNunjucksAsyncShortcode(
    "responsiveBannerImage",
    responsiveBannerImage,
  );
  eleventyConfig.addNunjucksAsyncShortcode(
    "projectContentImages",
    projectContentImages,
  );

  // Hook up RSS plugin here if needed
  eleventyConfig.addPlugin(feedPlugin, {
    type: "atom",
    outputPath: "/feed.xml",
    collection: {
      name: "blog",
      limit: 10,
    },
    metadata: {
      language: "en",
      title: "Blog | Jack Osborne",
      subtitle: "The Blog of Jack Osborne",
      base: "https://jackosborne.com/blog/",
      author: {
        name: "Jack Osborne",
        email: "jack@jackosborne.com",
      },
    },
  });

  // Minify HTML in production only
  eleventyConfig.addTransform("htmlmin", async function (content) {
    if (!isProduction) return content;

    if ((this.page.outputPath || "").endsWith(".html")) {
      return await htmlmin.minify(content, {
        useShortDoctype: true,
        removeComments: true,
        collapseWhitespace: true,
      });
    }

    return content;
  });

  // Add Sitemap plugin with custom filtering
  eleventyConfig.addPlugin(pluginSitemap, {
    lastModifiedProperty: "modified",

    sitemap: {
      hostname: "https://jackosborne.com",
      filter: (url, page) => {
        if (!url || typeof url !== "string") return false;

        const normalizedUrl = url.replace(/\/+$/, "");

        const ignoredPaths = ["/feed.xml", "/404.html"];
        const isIgnored = ignoredPaths.some((path) =>
          normalizedUrl.endsWith(path),
        );
        const explicitlyIgnored = page.data?.sitemap?.ignore === true;

        return !isIgnored && !explicitlyIgnored;
      },
    },
  });

  // Add a filtered "pagesForSitemap" collection
  eleventyConfig.addCollection("pagesForSitemap", function (collectionApi) {
    return collectionApi
      .getAll()
      .filter((item) => {
        if (!item.url) return false;
        if (!item.outputPath?.endsWith(".html")) return false;
        if (item.url.endsWith("/feed.xml") || item.url.endsWith("/404.html"))
          return false;
        if (item.data?.sitemap?.ignore === true) return false;
        return true;
      })
      .map((item) => ({
        url: item.url,
        data: item.data,
        // The sitemap plugin otherwise falls back to Eleventy's inferred
        // page date. Suppress that fallback unless front matter explicitly
        // provides a meaningful content modification date.
        date: item.data?.modified ? item.date : undefined,
      }));
  });

  eleventyConfig.addShortcode("personasvg", function (filename) {
    const filePath = path.join("src/_includes/personas", filename);
    try {
      return fs.readFileSync(filePath, "utf8").replace(
        "<svg ", '<svg aria-hidden="true" focusable="false" '
      );
    } catch (err) {
      console.warn(`SVG not found: ${filePath}`);
      return `<svg><!-- missing: ${filename} --></svg>`;
    }
  });

  return {
    templateFormats: ["md", "njk", "html", "liquid", "11ty.js"],
    markdownTemplateEngine: "njk",
    dataTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    pathPrefix: "/",
    dir: {
      input: "src",
      output: "_site",
    },
  };
};
