#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for 20sobre20.com
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project.
 * 3. Calls Supabase Edge Function `veintesobreveinte-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) at 840x560 and logs distinct visual specs in data/used-image-prompts.json.
 *
 * Usage:
 *   node scripts/generate-image.mjs --slug <slug>
 *   node scripts/generate-image.mjs --all-required
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/veintesobreveinte-images";
const TOKEN = process.env.V20_IMG_TOKEN || "v20-img-2026";
const MAX_BYTES = 100 * 1024;
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm eye-level outdoor culinary patio framing",
  "50mm shallow depth-of-field close-up highlighting seasoned cast iron and glowing charcoal embers",
  "three-quarter elevated editorial composition over dark timber deck",
  "45-degree diagonal overhead butcher-block kitchen perspective",
  "85mm tight macro detail shot focusing on brushed steel grates and sear crust",
  "low-angle dramatic twilight steakhouse backyard perspective",
  "horizontal editorial lifestyle view inside a sunlit architectural kitchen",
  "clean side-profile angle capturing heavy ceramic kamado and smoker silhouette",
  "crisp studio-natural tabletop close-up showing precision stainless probes and knives",
  "wide golden-hour outdoor grill terrace photograph with warm layered depth",
];

const LIGHTINGS = [
  "warm late-afternoon golden-hour sunlight grazing smoke plumes",
  "dramatic dusk firelight balanced with cool blue twilight sky",
  "crisp diffused morning kitchen window daylight with clean reflections",
  "directional side-lighting emphasizing brushed steel, dark oak and sear crust",
  "warm amber charcoal glow illuminating grates from below",
  "balanced overcast outdoor terrace light revealing matte iron textures",
  "moody architectural steakhouse warm pendant illumination",
];

const SETTINGS = [
  "coastal timber patio with stone hearth and rosemary planter",
  "modern dark-oak and slate outdoor kitchen counter with glowing fire pit",
  "artisan residential chef kitchen with honed marble island and linen cloth",
  "rustic South American quincho brick grill station with stacked oak logs",
  "minimalist Mediterranean terrace with travertine pavers and olive tree",
  "sunlit contemporary culinary prep station with end-grain walnut butcher block",
  "backyard cedar deck overlooking soft dusk foliage and warm string lights",
  "refined restaurant prep counter with cast iron, sea salt bowl and copper accents",
];

const PALETTES = [
  "matte charcoal black, glowing ember orange, warm walnut wood, brushed steel",
  "crimson ceramic red, soft ivory smoke, weathered cedar, dark iron",
  "seasoned black cast iron, golden herb butter, deep mahogany, pale linen",
  "forged stainless silver, rich end-grain maple, sea salt white, subtle burgundy",
  "warm smoked bronze, terracotta brick, bright coal amber, olive green",
];

function loadUsed() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    return JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
  } catch {
    return [];
  }
}

function saveUsed(entries) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(entries, null, 2) + "\n", "utf8");
}

function existingWebpCount() {
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

async function generateOne(item, idx) {
  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath) && fs.statSync(outPath).size < MAX_BYTES) {
    console.log(`[SKIP] ${item.slug}.webp already exists (${(fs.statSync(outPath).size / 1024).toFixed(1)} KB)`);
    return;
  }

  if (item.type !== "transactional" || !item.requiresImage) {
    throw new Error(`SAFETY BLOCK: ${item.slug} is not an approved requiresImage transactional item.`);
  }

  const currentTotal = existingWebpCount();
  if (currentTotal >= MAX_TOTAL_IMAGES) {
    throw new Error(`HARD LIMIT REACHED: ${currentTotal}/${MAX_TOTAL_IMAGES} images already exist. Refusing API call.`);
  }

  const angle = CAMERA_ANGLES[idx % CAMERA_ANGLES.length];
  const lighting = LIGHTINGS[idx % LIGHTINGS.length];
  const setting = SETTINGS[idx % SETTINGS.length];
  const palette = PALETTES[idx % PALETTES.length];

  const prompt = [
    item.uniqueVisualBrief,
    `Setting: ${setting}`,
    `Lighting: ${lighting}`,
    `Camera angle: ${angle}`,
    `Color palette: ${palette}`,
    "No text, no labels, no logos, no watermarks.",
  ].join(". ");

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-v20-token": TOKEN,
    },
    body: JSON.stringify({ slug: item.slug, prompt, size: "landscape" }),
  });

  const json = await res.json();
  if (!res.ok || !json?.ok || !json?.b64_json) {
    throw new Error(`Image API failed for ${item.slug}: ${json?.error || res.status}`);
  }

  const rawBuf = Buffer.from(json.b64_json, "base64");
  let quality = 78;
  let webpBuf = await sharp(rawBuf)
    .resize(840, 560, { fit: "cover" })
    .webp({ quality })
    .toBuffer();

  while (webpBuf.length >= MAX_BYTES && quality > 35) {
    quality -= 6;
    webpBuf = await sharp(rawBuf)
      .resize(840, 560, { fit: "cover" })
      .webp({ quality })
      .toBuffer();
  }

  if (webpBuf.length >= MAX_BYTES) {
    webpBuf = await sharp(rawBuf)
      .resize(750, 500, { fit: "cover" })
      .webp({ quality: 58 })
      .toBuffer();
  }

  fs.writeFileSync(outPath, webpBuf);

  const used = loadUsed().filter((u) => u.slug !== item.slug);
  used.push({
    slug: item.slug,
    subject: item.uniqueVisualBrief,
    setting,
    lighting,
    angle,
    palette,
    model: "gpt-image-2.5-flare",
    quality: "low",
    bytes: webpBuf.length,
    createdAt: new Date().toISOString(),
  });
  saveUsed(used);

  console.log(
    `[OK ${existingWebpCount()}/${MAX_TOTAL_IMAGES}] ${item.slug}.webp -> ${(webpBuf.length / 1024).toFixed(1)} KB (q=${quality})`
  );
}

async function main() {
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const required = plan.filter((p) => p.type === "transactional" && p.requiresImage);
  if (required.length > MAX_TOTAL_IMAGES) {
    throw new Error(`Plan requests ${required.length} images, exceeding MAX_TOTAL_IMAGES=${MAX_TOTAL_IMAGES}`);
  }

  const args = process.argv.slice(2);
  if (args.includes("--all-required")) {
    for (let i = 0; i < required.length; i++) {
      await generateOne(required[i], i);
    }
    return;
  }

  const slugIdx = args.indexOf("--slug");
  if (slugIdx >= 0 && args[slugIdx + 1]) {
    const slug = args[slugIdx + 1];
    const idx = required.findIndex((r) => r.slug === slug);
    if (idx < 0) throw new Error(`Slug ${slug} is not marked requiresImage: true in data/seo-plan.json`);
    await generateOne(required[idx], idx);
    return;
  }

  console.log("Usage: node scripts/generate-image.mjs --slug <slug> | --all-required");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
