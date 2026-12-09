import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, extname, join } from "node:path";

const root = process.cwd();
const contextDir = "/tmp/figma-exact";
const outputDir = join(root, "my-website", "figma-exact");
const imageDir = join(root, "my-assets", "images");
const transparentPng = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M/wHwAF/gL+X8iKAAAAAElFTkSuQmCC";
const sections = [
  ["home-nav", "ExactHomeNav"],
  ["home-hero", "ExactHomeHero"],
  ["home-stays", "ExactHomeStays"],
  ["home-footer", "ExactHomeFooter"],
  ["listing-nav", "ExactListingNav"],
  ["listing-title", "ExactListingTitle"],
  ["listing-actions", "ExactListingActions"],
  ["listing-save", "ExactListingSave"],
  ["listing-gallery", "ExactListingGallery"],
  ["listing-main", "ExactListingMain"],
  ["listing-footer", "ExactListingFooter"],
  ["booking-nav", "ExactBookingNav"],
  ["booking-main", "ExactBookingMain"],
  ["booking-footer", "ExactBookingFooter"],
];

mkdirSync(outputDir, { recursive: true });
mkdirSync(imageDir, { recursive: true });

const assetFiles = new Map();
for (const [source] of sections) {
  const text = readFileSync(join(contextDir, `${source}.txt`), "utf8");
  for (const match of text.matchAll(/http:\/\/localhost:3845\/assets\/([a-f0-9]+)\.(png|svg)/g)) {
    if (match[1] === "10c13ac1a228a365cb98a0064b1d5afbc84887b2") continue;
    assetFiles.set(match[1], match[2]);
  }
}

for (const [hash, extension] of assetFiles) {
  const target = join(imageDir, `figma-${hash}.${extension}`);
  try {
    readFileSync(target);
    continue;
  } catch {}
  const response = await fetch(`http://localhost:3845/assets/${hash}.${extension}`, {
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) throw new Error(`Asset download failed: ${hash}.${extension} (${response.status})`);
  writeFileSync(target, Buffer.from(await response.arrayBuffer()));
}

for (const [source, component] of sections) {
  let text = readFileSync(join(contextDir, `${source}.txt`), "utf8");
  const trailing = text.indexOf("\nSUPER CRITICAL:");
  if (trailing >= 0) text = text.slice(0, trailing);
  text = text.replace(
    /const (img[A-Za-z0-9_]+) = "http:\/\/localhost:3845\/assets\/([a-f0-9]+)\.(png|svg)";/g,
    (_line, variable, hash) => `const ${variable} = ${hash === "10c13ac1a228a365cb98a0064b1d5afbc84887b2" ? JSON.stringify(transparentPng) : `imageUrl("figma-${hash}")!`};`,
  );
  text = `import { imageUrl } from "@/assets/images";\n\n${text.trim()}\n`;
  text = text.replace(/export default function [A-Za-z0-9_]+\(\)/, `export default function ${component}()`);
  writeFileSync(join(outputDir, `${component}.tsx`), text);
}

console.log(JSON.stringify({
  assets: assetFiles.size,
  components: sections.map(([, component]) => component),
}, null, 2));
