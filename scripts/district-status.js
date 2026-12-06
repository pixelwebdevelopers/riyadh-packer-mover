/**
 * Lists all 97 registered Riyadh districts grouped by zone, showing which
 * ones are LIVE (have full bilingual content) vs PENDING CONTENT.
 *
 * Usage: node scripts/district-status.js
 */
const fs = require("fs");
const path = require("path");

const registrySrc = fs.readFileSync(
  path.join(process.cwd(), "src/data/districtRegistry.ts"),
  "utf8"
);

const registryMatches = [
  ...registrySrc.matchAll(
    /\{\s*slug:\s*"([^"]+)",\s*zoneKey:\s*"([^"]+)",\s*name:\s*\{\s*en:\s*"([^"]+)",\s*ar:\s*"([^"]+)"\s*\},\s*layoutVariant:\s*"([^"]+)"\s*\}/g
  ),
];

const dataDir = path.join(process.cwd(), "src/data");
const dataFiles = fs
  .readdirSync(dataDir)
  .filter((f) => f === "districtsData.ts" || /^districtsBatch\d+\.ts$/.test(f));

const publishedSlugs = new Set();
for (const file of dataFiles) {
  const src = fs.readFileSync(path.join(dataDir, file), "utf8");
  for (const m of src.matchAll(/^\s{2}"?([a-z0-9-]+)"?:\s*\{/gm)) {
    const slug = m[1];
    const idx = src.indexOf(m[0]);
    const nextIdx = src.indexOf("\n  },", idx);
    const block = src.slice(idx, nextIdx === -1 ? src.length : nextIdx);
    if (!block.includes("published: false")) {
      publishedSlugs.add(slug);
    }
  }
}

const byZone = {};
for (const [, slug, zoneKey, en, ar, layoutVariant] of registryMatches) {
  if (!byZone[zoneKey]) byZone[zoneKey] = { published: [], pending: [] };
  const entry = { slug, en, ar, layoutVariant };
  if (publishedSlugs.has(slug)) {
    byZone[zoneKey].published.push(entry);
  } else {
    byZone[zoneKey].pending.push(entry);
  }
}

let totalPub = 0;
let totalPend = 0;

for (const [zone, lists] of Object.entries(byZone)) {
  totalPub += lists.published.length;
  totalPend += lists.pending.length;
  console.log(`\n=== ${zone.toUpperCase()} (${lists.published.length} live / ${lists.pending.length} pending) ===`);
  if (lists.published.length) {
    console.log("  LIVE:");
    lists.published.forEach((d) => console.log(`    [x] ${d.slug} (${d.en} / ${d.ar}) [${d.layoutVariant}]`));
  }
  if (lists.pending.length) {
    console.log("  PENDING CONTENT:");
    lists.pending.forEach((d) => console.log(`    [ ] ${d.slug} (${d.en} / ${d.ar}) [${d.layoutVariant}]`));
  }
}

console.log(`\nSUMMARY: ${totalPub} live, ${totalPend} pending (${totalPub + totalPend} total registered).`);
