import { createRequire } from 'node:module';
import { mkdirSync, statSync, readdirSync } from 'node:fs';
const require = createRequire(import.meta.url);
const sharp = require('sharp');

const ROOT = '/Users/mangejlu/Documents/Claude';
mkdirSync('public/media', { recursive: true });

/**
 * Everything ships as WebP at two widths for a srcset. HEIC in particular has
 * to be converted: Safari renders it, nothing else does, so shipping it as-is
 * would leave most visitors with a broken image.
 */
const JOBS = [
  // HAWK product screenshots — tall app captures.
  ['Case Study Images/Hawk/DashboardHawk.png',        'hawk-dashboard'],
  ['Case Study Images/Hawk/FindingsProcessHawk.png',  'hawk-findings'],
  ['Case Study Images/Hawk/WorkspaceHawk.png',        'hawk-workspace'],
  ['Case Study Images/Hawk/AskDocumentation.png',     'hawk-request'],
  // BloomWatch stills, captured from the running app.
  // BloomWatch, captured from the running app.
  ['Case Study Images/BloomWatch/map.png',       'bloom-map'],
  ['Case Study Images/BloomWatch/dashboard.png', 'bloom-dashboard'],
  ['Case Study Images/BloomWatch/Alerts.png',    'bloom-alerts'],
  // Hobbies.
  ['Hobbies/ArtPainting/91B0DDD8-C57D-429D-A4EC-166279CF998D.JPG', 'about-painting-1'],
  ['Hobbies/ArtPainting/A15A27C6-5065-49DE-9B3E-95FD768B493E.JPG', 'about-painting-2'],
  ['Hobbies/Art, theatre/IMG_0647.jpg',                            'about-theatre'],
];

/**
 * HEIC goes through macOS `sips` first: sharp's HEIF decoder fails on Apple's
 * variant ("bad seek"), and HEIC only renders in Safari anyway, so these have
 * to become WebP regardless.
 */
const STAGE = '/private/tmp/claude-501/-Users-mangejlu-Documents-Claude/a1e6fee3-8cef-43de-a61f-56b93324a3bc/scratchpad/heic';
const HEIC_JOBS = [
  [`${STAGE}/IMG_5591.jpg`, 'about-nobel'],
  [`${STAGE}/IMG_1616.jpg`, 'about-travel-1'],
  [`${STAGE}/IMG_2048.jpg`, 'about-travel-2'],
  [`${STAGE}/IMG_2419.jpg`, 'about-travel-3'],
];

const WIDTHS = [800, 1600];
let total = 0;

/**
 * Records the width each variant was actually written at.
 *
 * Sources narrower than 1600px can't produce a real 1600px file without
 * upscaling, and advertising one in a srcset that doesn't exist gives every
 * high-DPI visitor a broken image. So the manifest carries true widths and the
 * components build their srcset from it.
 */
const manifest = {};

// Start from the manifest already on disk. Staged sources (the HEIC copies in
// particular) live in temp folders that get cleared, and a missing source
// should keep the WebP that already ships rather than fail the whole run.
const { readFileSync, existsSync } = await import('node:fs');
const previous = (() => {
  try {
    const src = readFileSync('src/data/media.ts', 'utf8');
    return JSON.parse(src.slice(src.indexOf('{'), src.lastIndexOf('}') + 1));
  } catch { return {}; }
})();

/**
 * Finds a file by a distinctive fragment of its name.
 *
 * macOS screenshot filenames contain a narrow no-break space (U+202F) before
 * "AM"/"PM", which looks identical to a normal space in a terminal and makes
 * a hardcoded path silently fail to match. Searching by fragment sidesteps it.
 */
function findIn(dir, fragment) {
  const hit = readdirSync(`${ROOT}/${dir}`).find((f) => f.includes(fragment));
  if (!hit) throw new Error(`no file matching "${fragment}" in ${dir}`);
  return `${ROOT}/${dir}/${hit}`;
}

// Kairuu product screens, matched by capture time.
// The improved prototype after usability testing (sway-cactus), captured at the
// same 1470x785 @2x as the originals so before and after line up exactly.
const KAIRUU_FINAL = [
  'landing', 'signin', 'dashboard', 'upload', 'sorted', 'documents',
  'create-type', 'create-files', 'create-settings', 'create-review',
  'library', 'resource', 'quiz', 'flashcards', 'video',
]
  .map((n) => [`${ROOT}/Case Study Images/Kairuu/final-site/${n}.png`, `kairuu-${n}`]);

// Before/after pairs for each usability fix: first version (azul-mount) vs the
// improved one (sway-cactus), both captured at 1470x785 @2x.
const KAIRUU_FIXES = ['meaning', 'options', 'preview', 'upload', 'edit']
  .flatMap((k) => ['before', 'after'].map((side) =>
    [`${ROOT}/Case Study Images/Kairuu/fixes/${side}-${k}.png`, `kairuu-fix-${k}-${side}`]));

// Images that came with the reworked Kairuu case study document.
const KAIRUU_DOC = [
  ['persona-teacher.png',  'kairuu-persona-teacher'],
  ['persona-tutor.png',    'kairuu-persona-tutor'],
  ['persona-students.png', 'kairuu-persona-students'],
  ['user-flow.png',        'kairuu-flow'],
].map(([file, name]) => [`${ROOT}/Case Study Images/Kairuu/from-doc/${file}`, name]);

// Competitor screens exported from the "Mari" Figma file (02 — Competitive
// Analysis). Account emails are blurred in the saved PNGs.
const KAIRUU_FIGMA = [
  'competitor-formswrite', 'competitor-google-drive', 'competitor-notion',
  'competitor-raindrop', 'competitor-thedrive',
].map((f) => [`${ROOT}/Case Study Images/Kairuu/from-figma/${f}.png`, `kairuu-${f}`]);

// Gray wireframes of the first prototype, exported from the Figma file "Kairuu
// wireframes (first prototype)", page "Wireframes: simplified".
const KAIRUU_WIRES = [
  ['03-dashboard', 'dashboard'], ['04-upload', 'upload'],
  ['06-generate-format', 'generate'], ['08-library', 'library'], ['09-resource', 'resource'],
].map(([f, n]) => [`${ROOT}/Case Study Images/Kairuu/wireframes/simplified/${f}.png`, `kairuu-wire-${n}`]);

// The research insights wall, built in FigJam ("Kairuu research insights wall").
const KAIRUU_WALL = [[`${ROOT}/Case Study Images/Kairuu/insights-wall.png`, 'kairuu-insights-wall']];

const ALL = [
  ...JOBS.map(([rel, name]) => [`${ROOT}/${rel}`, name]),
  ...KAIRUU_FINAL,
  ...KAIRUU_FIXES,
  ...KAIRUU_WIRES,
  ...KAIRUU_WALL,
  ...KAIRUU_DOC,
  ...KAIRUU_FIGMA,
  ...HEIC_JOBS,
];

for (const [src, name] of ALL) {
  if (!existsSync(src)) {
    if (previous[name]) {
      manifest[name] = previous[name];
      console.log(`${name.padEnd(20)} source missing, keeping the shipped files`);
      continue;
    }
    throw new Error(`missing source for ${name}: ${src}`);
  }
  const meta = await sharp(src).metadata();
  const variants = [];
  // A small source is already soft; spending fewer bits on it just adds
  // compression artefacts to blur.
  const quality = meta.width <= 900 ? 92 : 78;
  for (const w of WIDTHS) {
    const out = `public/media/${name}-${w}.webp`;
    const info = await sharp(src)
      .rotate()                       // honour EXIF orientation
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality })
      .toFile(out);
    // withoutEnlargement means the file can come out narrower than asked.
    variants.push({ file: `${name}-${w}.webp`, width: info.width, height: info.height });
    total += statSync(out).size;
  }
  // Drop a variant that ended up identical in width to a smaller one.
  const unique = [];
  for (const v of variants) {
    if (!unique.some((u) => u.width === v.width)) unique.push(v);
  }
  manifest[name] = { variants: unique, width: unique.at(-1).width, height: unique.at(-1).height };
  const first = statSync(`public/media/${name}-${WIDTHS[0]}.webp`);
  console.log(
    `${name.padEnd(20)} ${String(meta.width) + 'x' + meta.height}`.padEnd(38) +
    `-> ${(statSync(src).size / 1024 / 1024).toFixed(2)}MB becomes ${(first.size / 1024).toFixed(0)}KB @800w`,
  );
}
console.log(`\ntotal image payload: ${(total / 1024 / 1024).toFixed(2)} MB`);

const { writeFileSync } = await import('node:fs');
writeFileSync(
  'src/data/media.ts',
  '// Generated by scripts/convert-images.mjs. Do not edit by hand.\n' +
  '// Carries the width each variant was really written at, so srcset never\n' +
  '// advertises a file that was skipped as an upscale.\n' +
  'export const media = ' + JSON.stringify(manifest, null, 2) + ' as const;\n' +
  '\nexport type MediaName = keyof typeof media;\n',
);
console.log('wrote src/data/media.ts');
