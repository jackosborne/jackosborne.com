// Link previews for case studies.
//
// Each case study names one image with `socialImage` in its front matter
// (usually its homepage card image). The build turns it into a 1200 × 630
// preview (rendered at 2x) on the dark stage colour, so apps never crop or
// squash a device:
//
// - Tall phones and tall web pages sit in from the top and run off the
//   bottom, as on the homepage.
// - Anything else is trimmed to its visible pixels and scaled to fit inside the
//   padding. If the artwork runs off the top or bottom of its source image,
//   it stays flush with that edge; it is always centred horizontally.
//
// The filter returns the preview's URL straight away; the files are written
// once the build finishes, so templates stay synchronous.

const fs = require("node:fs");
const path = require("node:path");
const { createHash } = require("node:crypto");
const sharp = require("sharp");

const SCALE = 2;
const WIDTH = 1200 * SCALE;
const HEIGHT = 630 * SCALE;
const PADDING = 64 * SCALE;
const PHONE_WIDTH = 410 * SCALE;
const PAGE_WIDTH = 880 * SCALE;
const OBJECT_HEIGHT = 440 * SCALE;
const BACKGROUND = "#3e4045"; // --color-dark-stage
const VERSION = "5";

const queue = new Map();

function sourceFile(url) {
  const file = path.join("src", url.replace(/^\/+/, ""));
  if (fs.existsSync(file)) return file;
  // Theme-specific images keep their light version in a light/ folder.
  const light = path.join(path.dirname(file), "light", path.basename(file));
  if (fs.existsSync(light)) return light;
  return null;
}

function socialPreviewUrl(url) {
  const file = url && sourceFile(url);
  if (!file) return url;
  const digest = createHash("sha256").update(`${VERSION}:${file}`).digest("hex").slice(0, 12);
  const output = `/_/images/social/${digest}.jpg`;
  queue.set(output, file);
  return output;
}

async function visibleBox(file) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let left = info.width, top = info.height, right = -1, bottom = -1;
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      if (data[(y * info.width + x) * 4 + 3] > 8) {
        if (x < left) left = x;
        if (x > right) right = x;
        if (y < top) top = y;
        if (y > bottom) bottom = y;
      }
    }
  }
  if (right < 0) return { left: 0, top: 0, width: info.width, height: info.height, source: info };
  return { left, top, width: right - left + 1, height: bottom - top + 1, source: info };
}

async function renderPreview(file, destination) {
  const box = await visibleBox(file);
  const art = sharp(file).extract({ left: box.left, top: box.top, width: box.width, height: box.height });
  const edge = {
    top: box.top === 0,
    bottom: box.top + box.height === box.source.height,
    left: box.left === 0,
    right: box.left + box.width === box.source.width,
  };
  // Touching both opposite edges just means the image is cropped tight; only
  // a single edge on an axis means the artwork bleeds off that side.
  const touches = {
    top: edge.top && !edge.bottom,
    bottom: edge.bottom && !edge.top,
    // Horizontal bleeds aren't honoured: device art is often offset in its
    // source (the watch sits against the left edge), so always centre it.
    left: false,
    right: false,
  };

  let width;
  let height;
  let left;
  let top;
  // A screenshot fills its box nearly to the corner (browser windows round
  // theirs slightly); a device's rounded body leaves its corners transparent.
  const inset = Math.round(Math.min(box.width, box.height) * 0.06);
  const corner = await sharp(file).extract({ left: box.left + inset, top: box.top + inset, width: 1, height: 1 }).ensureAlpha().raw().toBuffer();
  const opaqueCorner = corner[3] > 200;
  const tallPage = opaqueCorner && box.height / box.width > 0.8;

  if (box.height / box.width > 1.6 || tallPage) {
    // A phone or a tall web page: in from the top and off the bottom, so the
    // part that identifies it is shown large.
    width = box.height / box.width > 1.6 ? PHONE_WIDTH : PAGE_WIDTH;
    height = Math.round(box.height * (width / box.width));
    left = Math.round((WIDTH - width) / 2);
    top = PADDING;
  } else {
    const roomX = WIDTH - (touches.left ? 0 : PADDING) - (touches.right ? 0 : PADDING);
    const roomY = HEIGHT - (touches.top ? 0 : PADDING) - (touches.bottom ? 0 : PADDING);
    // Devices (transparent corners) are capped so a watch matches a phone.
    const maxHeight = opaqueCorner ? roomY : Math.min(roomY, OBJECT_HEIGHT);
    const scale = Math.min(roomX / box.width, maxHeight / box.height);
    width = Math.round(box.width * scale);
    height = Math.round(box.height * scale);
    left = touches.left && !touches.right ? 0
      : touches.right && !touches.left ? WIDTH - width
      : Math.round((WIDTH - width) / 2);
    top = touches.top && !touches.bottom ? 0
      : touches.bottom && !touches.top ? HEIGHT - height
      : Math.round((HEIGHT - height) / 2);
  }

  let layer = await art.resize(width, height).png().toBuffer();
  // Trim whatever runs past the canvas, so the composite stays in bounds.
  const visibleHeight = Math.min(height, HEIGHT - top);
  if (visibleHeight < height) {
    layer = await sharp(layer).extract({ left: 0, top: 0, width, height: visibleHeight }).toBuffer();
  }

  await sharp({ create: { width: WIDTH, height: HEIGHT, channels: 4, background: BACKGROUND } })
    .composite([{ input: layer, left, top }])
    .flatten({ background: BACKGROUND })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(destination);
}

async function writeSocialPreviews(outputDir) {
  for (const [url, file] of queue) {
    const destination = path.join(outputDir, url);
    if (fs.existsSync(destination) && fs.statSync(destination).mtimeMs >= fs.statSync(file).mtimeMs) continue;
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    await renderPreview(file, destination);
  }
}

module.exports = { socialPreviewUrl, writeSocialPreviews, renderPreview, WIDTH, HEIGHT };
