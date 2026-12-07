/**
 * Strips a baked-in transparency checkerboard from a supplied logo and writes
 * an RGBA PNG. The artwork itself is untouched: same size, same colours, same
 * drawing — only the alpha channel and the pixels that were checkerboard
 * change. Nothing is resized or re-saved through a lossy step.
 *
 *   node scripts/strip-logo-background.mjs <in.png> [out.png]
 *
 * Run on the Christmas logo when it arrives flattened; the main logo is
 * already transparent.
 */
import sharp from "sharp";
import { writeFile } from "node:fs/promises";

const SOURCE = process.argv[2] ?? "public/logos/logo-christmas.png";
const TARGET = process.argv[3] ?? SOURCE;

const { data, info } = await sharp(SOURCE)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const W = info.width;
const H = info.height;

// The two checker greys, as measured.
const LIGHT = [194, 193, 193];
const DARK = [131, 131, 131];

const px = (x, y) => {
  const i = (y * W + x) * 4;
  return [data[i], data[i + 1], data[i + 2]];
};
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
const bgDist = (p) => Math.min(dist(p, LIGHT), dist(p, DARK));

// 1. Background seeds: pixels sitting on one of the two checker tones.
const SEED = 45;
const seed = new Uint8Array(W * H);
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    if (bgDist(px(x, y)) <= SEED) seed[y * W + x] = 1;
  }
}

// 2. Keep the large seeds: the open background and the enclosed gaps inside
//    letter counters. Small ones are compression specks and stay as they are
//    until the despeckle pass.
const bg = new Uint8Array(W * H);
const seen = new Uint8Array(W * H);
const stack = new Int32Array(W * H);
for (let start = 0; start < W * H; start++) {
  if (!seed[start] || seen[start]) continue;
  let top = 0;
  stack[top++] = start;
  seen[start] = 1;
  const group = [];
  while (top > 0) {
    const i = stack[--top];
    group.push(i);
    const x = i % W;
    const y = (i - x) / W;
    if (x > 0 && seed[i - 1] && !seen[i - 1]) {
      seen[i - 1] = 1;
      stack[top++] = i - 1;
    }
    if (x < W - 1 && seed[i + 1] && !seen[i + 1]) {
      seen[i + 1] = 1;
      stack[top++] = i + 1;
    }
    if (y > 0 && seed[i - W] && !seen[i - W]) {
      seen[i - W] = 1;
      stack[top++] = i - W;
    }
    if (y < H - 1 && seed[i + W] && !seen[i + W]) {
      seen[i + W] = 1;
      stack[top++] = i + W;
    }
  }
  // Threshold: a real gap is tens of pixels; noise is a few.
  if (group.length >= 60) for (const i of group) bg[i] = 1;
}
let bgCount = 0;
for (let i = 0; i < bg.length; i++) bgCount += bg[i];
console.log(`background ${bgCount} px (${((bgCount / (W * H)) * 100).toFixed(1)}%)`);

if (bgCount / (W * H) < 0.05) {
  console.log("No checkerboard found — the file already has a real alpha channel. Left untouched.");
  process.exit(0);
}

// 3. Alpha. Solid pixels keep their exact colour. The 1-2 px rim where the
//    artwork was anti-aliased against the checker is unmixed: alpha from the
//    blend, colour from the artwork it fades into.
const out = Buffer.alloc(W * H * 4);
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = y * W + x;
    const o = i * 4;
    if (bg[i]) continue; // already zeroed

    const c = px(x, y);
    const dB = bgDist(c);

    if (dB >= 110) {
      out[o] = c[0];
      out[o + 1] = c[1];
      out[o + 2] = c[2];
      out[o + 3] = 255;
      continue;
    }

    // Local background tone, and the artwork colour this pixel fades into:
    // the neighbour that is furthest from the background.
    let B = null;
    let F = null;
    let fDist = -1;
    for (let dy = -2; dy <= 2; dy++) {
      const ny = y + dy;
      if (ny < 0 || ny >= H) continue;
      for (let dx = -2; dx <= 2; dx++) {
        const nx = x + dx;
        if (nx < 0 || nx >= W) continue;
        const n = py(nx, ny);
        if (bg[ny * W + nx]) {
          if (!B) B = n;
          continue;
        }
        const d = bgDist(n);
        if (d > fDist) {
          fDist = d;
          F = n;
        }
      }
    }
    if (!B) B = bgDist(c) === dist(c, LIGHT) ? LIGHT : DARK;
    if (!F || fDist < 40) {
      // No solid artwork nearby: treat as background.
      continue;
    }

    const v = [F[0] - B[0], F[1] - B[1], F[2] - B[2]];
    const w = [c[0] - B[0], c[1] - B[1], c[2] - B[2]];
    const denom = v[0] ** 2 + v[1] ** 2 + v[2] ** 2;
    let a = denom === 0 ? 1 : (v[0] * w[0] + v[1] * w[1] + v[2] * w[2]) / denom;
    a = Math.max(0, Math.min(1, a));

    if (a <= 0.06) continue;
    out[o] = F[0];
    out[o + 1] = F[1];
    out[o + 2] = F[2];
    out[o + 3] = a >= 0.97 ? 255 : Math.round(a * 255);
  }
}

function py(x, y) {
  const i = (y * W + x) * 4;
  return [data[i], data[i + 1], data[i + 2]];
}

// 4. Despeckle. Two kinds of leftover: islands too small to be artwork, and
//    neutral-grey islands (checker seams, every one of them) — nothing in this
//    logo is a mid grey, so those can go whatever their size.
const visited = new Uint8Array(W * H);
const st2 = new Int32Array(W * H);
let removed = 0;
let greyRemoved = 0;
for (let start = 0; start < W * H; start++) {
  if (visited[start] || out[start * 4 + 3] < 32) continue;
  let top = 0;
  st2[top++] = start;
  visited[start] = 1;
  const group = [];
  while (top > 0) {
    const i = st2[--top];
    group.push(i);
    const x = i % W;
    const y = (i - x) / W;
    const push = (n) => {
      if (visited[n] || out[n * 4 + 3] < 32) return;
      visited[n] = 1;
      st2[top++] = n;
    };
    if (x > 0) push(i - 1);
    if (x < W - 1) push(i + 1);
    if (y > 0) push(i - W);
    if (y < H - 1) push(i + W);
  }

  let neutral = 0;
  let lumaSum = 0;
  for (const i of group) {
    const r = out[i * 4];
    const g = out[i * 4 + 1];
    const b = out[i * 4 + 2];
    const spread = Math.max(r, g, b) - Math.min(r, g, b);
    if (spread <= 18) neutral++;
    lumaSum += 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  const luma = lumaSum / group.length;
  const isGrey = neutral / group.length > 0.9 && luma >= 100 && luma <= 220;

  if (group.length < 40 || isGrey) {
    if (isGrey) greyRemoved += group.length;
    else removed += group.length;
    for (const i of group) {
      out[i * 4] = 0;
      out[i * 4 + 1] = 0;
      out[i * 4 + 2] = 0;
      out[i * 4 + 3] = 0;
    }
  }
}
console.log(`despeckle ${removed} px, grey leftovers ${greyRemoved} px`);

const png = await sharp(out, { raw: { width: W, height: H, channels: 4 } })
  .png({ compressionLevel: 9 })
  .toBuffer();
await writeFile(TARGET, png);
console.log("written", TARGET, `${Math.round(png.length / 1024)} kB`);
