// Builds Figure 1 (IPO conceptual framework) as SVG inside HTML, then screenshots it with Edge.
import fs from "node:fs";
import { execFileSync } from "node:child_process";

const W = 1000;
const INK = "#000000";
const FILL = "#ffffff";
const HEAD = "#000000";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// crude word wrap by character count (Arial averages ~0.5 em per character)
function wrap(text, maxChars) {
  const words = text.split(" ");
  const lines = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > maxChars) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim();
  }
  if (cur) lines.push(cur);
  return lines;
}

let svg = "";
const rect = (x, y, w, h, fill, stroke = INK, sw = 2, r = 10) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const text = (x, y, s, { size = 21, bold = false, anchor = "start", fill = INK, italic = false } = {}) =>
  `<text x="${x}" y="${y}" font-family="Arial, Helvetica, sans-serif" font-size="${size}" font-weight="${bold ? 700 : 400}" font-style="${italic ? "italic" : "normal"}" text-anchor="${anchor}" fill="${fill}">${esc(s)}</text>`;

// column block: label + bullets, returns {svg, height}
function column(x, y, w, label, bullets, size = 20) {
  const lh = size * 1.32;
  const maxChars = Math.floor((w - 26) / (size * 0.5));
  let out = text(x, y, label, { size: size + 1, bold: true });
  let cy = y + lh + 4;
  for (const b of bullets) {
    const lines = wrap(b, maxChars - 2);
    lines.forEach((ln, i) => {
      if (i === 0) out += `<circle cx="${x + 6}" cy="${cy - size * 0.32}" r="3" fill="${INK}"/>`;
      out += text(x + 18, cy, ln, { size });
      cy += lh;
    });
    cy += 3;
  }
  return { svg: out, height: cy - y };
}

const left = 30, boxW = 850;      // main stack
let y = 20;

// ------------------------------------------------------------- INPUT
const colW = 270;
const inCols = [
  ["Knowledge requirements", [
    "Difficulties of users and cafe owners in finding cafes and ordering (survey and interviews)",
    "Cafe attributes users search by",
    "ISO/IEC 25010 and SUS",
    "Data Privacy Act of 2012",
  ]],
  ["Software requirements", [
    "React Native (Expo)",
    "Node.js and Express",
    "MongoDB Atlas",
    "Cloudinary",
    "OpenStreetMap maps",
    "Figma, Git and GitHub, Postman, Render",
  ]],
  ["Hardware requirements", [
    "Development computers",
    "Android and iOS smartphones with GPS and Internet connection",
  ]],
];
const inBlocks = inCols.map(([l, b], i) => column(left + 22 + i * (colW + 6), y + 118, colW - 10, l, b));
const inH = 118 + Math.max(...inBlocks.map((b) => b.height)) + 18;
svg += rect(left, y, boxW, inH, FILL);
svg += `<path d="M${left} ${y + 52} L${left} ${y + 10} Q${left} ${y} ${left + 10} ${y} L${left + boxW - 10} ${y} Q${left + boxW} ${y} ${left + boxW} ${y + 10} L${left + boxW} ${y + 52} Z" fill="${HEAD}" stroke="${INK}" stroke-width="2"/>`;
svg += text(left + boxW / 2, y + 36, "INPUT", { size: 28, bold: true, anchor: "middle", fill: "#ffffff" });
svg += text(left + boxW / 2, y + 80, "Resources and requirements needed to develop BrewMap", { size: 19, anchor: "middle", italic: true });
inBlocks.forEach((b) => (svg += b.svg));
for (const i of [1, 2]) svg += `<line x1="${left + 14 + i * (colW + 6) - 3}" y1="${y + 112}" x2="${left + 14 + i * (colW + 6) - 3}" y2="${y + inH - 14}" stroke="#808080" stroke-width="1.5"/>`;
const inputBottom = y + inH;

// ------------------------------------------------------------- arrow 1
const arrow = (x, y1, y2) =>
  `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2 - 14}" stroke="${INK}" stroke-width="4"/><polygon points="${x - 14},${y2 - 16} ${x + 14},${y2 - 16} ${x},${y2}" fill="${INK}"/>`;
const cx = left + boxW / 2;
y = inputBottom + 8;
svg += arrow(cx, y, y + 44);
y += 54;

// ------------------------------------------------------------- PROCESS
const steps = [
  ["1", "Requirements gathering and analysis", "Survey, interviews, and feature list"],
  ["2", "Design", "Figma prototype, database schema, REST API design"],
  ["3", "Development", "Scrum sprints for the mobile app and API"],
  ["4", "Testing", "Unit, API, and black-box tests"],
  ["5", "Deployment", "Render, and Expo Go or EAS build"],
  ["6", "Evaluation", "ISO/IEC 25010, SUS, usefulness, and recommendations"],
];
const stepW = 262, stepH = 150, gap = 12;
const procH = 92 + 2 * stepH + gap + 22;
const procTop = y;
svg += rect(left, y, boxW, procH, FILL);
svg += `<path d="M${left} ${y + 52} L${left} ${y + 10} Q${left} ${y} ${left + 10} ${y} L${left + boxW - 10} ${y} Q${left + boxW} ${y} ${left + boxW} ${y + 10} L${left + boxW} ${y + 52} Z" fill="${HEAD}" stroke="${INK}" stroke-width="2"/>`;
svg += text(left + boxW / 2, y + 36, "PROCESS", { size: 28, bold: true, anchor: "middle", fill: "#ffffff" });
svg += text(left + boxW / 2, y + 80, "Agile (Scrum) development of BrewMap", { size: 19, anchor: "middle", italic: true });
steps.forEach(([n, t, d], i) => {
  const col = i % 3, row = Math.floor(i / 3);
  const sx = left + 22 + col * (stepW + gap), sy = y + 96 + row * (stepH + gap);
  svg += rect(sx, sy, stepW, stepH, "#ffffff", INK, 1.8, 8);
  svg += `<circle cx="${sx + 26}" cy="${sy + 28}" r="15" fill="${HEAD}"/>` + text(sx + 26, sy + 35, n, { size: 19, bold: true, anchor: "middle", fill: "#fff" });
  const tl = wrap(t, 20);
  tl.forEach((ln, k) => (svg += text(sx + 50, sy + 33 + k * 24, ln, { size: 20, bold: true })));
  const dl = wrap(d, 28);
  dl.forEach((ln, k) => (svg += text(sx + 14, sy + 33 + tl.length * 24 + 8 + k * 22, ln, { size: 18 })));
});
const procBottom = y + procH;

// ------------------------------------------------------------- arrow 2
y = procBottom + 8;
svg += arrow(cx, y, y + 44);
y += 54;

// ------------------------------------------------------------- OUTPUT
const outColW = 405;
const outCols = [
  ["BrewMap mobile application", [
    "User module: map, search and filters, cafe profile, Grab and foodpanda links, favorites and reviews",
    "Cafe owner module: listing and delivery-link management, announcements",
    "Administrator module: verification, moderation, analytics",
  ]],
  ["Evaluation results", [
    "ISO/IEC 25010 ratings",
    "SUS usability score",
    "Perceived usefulness for finding and reaching cafes",
    "Recommendations for improvement",
  ]],
];
const outBlocks = outCols.map(([l, b], i) => column(left + 22 + i * (outColW + 8), y + 118, outColW - 20, l, b));
const outH = 118 + Math.max(...outBlocks.map((b) => b.height)) + 18;
const outTop = y;
svg += rect(left, y, boxW, outH, FILL);
svg += `<path d="M${left} ${y + 52} L${left} ${y + 10} Q${left} ${y} ${left + 10} ${y} L${left + boxW - 10} ${y} Q${left + boxW} ${y} ${left + boxW} ${y + 10} L${left + boxW} ${y + 52} Z" fill="${HEAD}" stroke="${INK}" stroke-width="2"/>`;
svg += text(left + boxW / 2, y + 36, "OUTPUT", { size: 28, bold: true, anchor: "middle", fill: "#ffffff" });
svg += text(left + boxW / 2, y + 80, "Results of the study", { size: 19, anchor: "middle", italic: true });
outBlocks.forEach((b) => (svg += b.svg));
svg += `<line x1="${left + 14 + outColW + 4}" y1="${y + 112}" x2="${left + 14 + outColW + 4}" y2="${y + outH - 14}" stroke="#808080" stroke-width="1.5"/>`;
const outBottom = y + outH;

// ------------------------------------------------------------- feedback arrow (right side)
const fx = left + boxW + 62;
const fy1 = outTop + outH / 2, fy2 = procTop + procH / 2;
svg += `<path d="M${left + boxW} ${fy1} L${fx} ${fy1} L${fx} ${fy2 + 2} L${left + boxW + 14} ${fy2 + 2}" fill="none" stroke="${INK}" stroke-width="4" stroke-dasharray="14 8"/>`;
svg += `<polygon points="${left + boxW + 16},${fy2 - 12} ${left + boxW + 16},${fy2 + 16} ${left + boxW},${fy2 + 2}" fill="${INK}"/>`;
const mid = (fy1 + fy2) / 2;
svg += `<text transform="translate(${fx + 36} ${mid}) rotate(-90)" font-family="Arial, Helvetica, sans-serif" font-size="19" font-style="italic" text-anchor="middle" fill="${INK}">Revisions based on test and evaluation results</text>`;

const H = Math.ceil(outBottom + 24);
const html = `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;background:#fff}</style></head><body><svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#ffffff"/>${svg}</svg></body></html>`;
fs.writeFileSync("C:/bmw/fig1.html", html);
console.log("figure size", W, H);

const edge = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
try {
  execFileSync(edge, [
    "--headless", "--disable-gpu", "--no-sandbox", "--hide-scrollbars",
    "--force-device-scale-factor=2", `--window-size=${W},${H + 120}`,
    "--default-background-color=FFFFFFFF",
    "--screenshot=C:\\bmw\\fig1_raw.png", "file:///C:/bmw/fig1.html",
  ], { stdio: "pipe" });
} catch (e) { console.log("edge exit:", e.status); }
console.log("raw exists:", fs.existsSync("C:/bmw/fig1_raw.png"));

// crop to the exact figure size (device scale factor 2)
import { createRequire } from "node:module";
const { PNG } = createRequire(import.meta.url)("pngjs");
const src = PNG.sync.read(fs.readFileSync("C:/bmw/fig1_raw.png"));
const cw = W * 2, ch = H * 2;
console.log("raw size", src.width, src.height, "-> crop", cw, ch);
const out = new PNG({ width: Math.min(cw, src.width), height: Math.min(ch, src.height) });
PNG.bitblt(src, out, 0, 0, out.width, out.height, 0, 0);
fs.writeFileSync("C:/bmw/fig1_ipo.png", PNG.sync.write(out));
console.log("wrote fig1_ipo.png", out.width, out.height, "ratio", (out.height / out.width).toFixed(4));

// black-and-white deliverable: remove any colour fringing from text anti-aliasing
{
  const g = PNG.sync.read(fs.readFileSync("C:/bmw/fig1_ipo.png"));
  for (let p = 0; p < g.data.length; p += 4) {
    const y = Math.round(0.299 * g.data[p] + 0.587 * g.data[p + 1] + 0.114 * g.data[p + 2]);
    g.data[p] = g.data[p + 1] = g.data[p + 2] = y;
  }
  fs.writeFileSync("C:/bmw/fig1_ipo.png", PNG.sync.write(g));
  console.log("converted to greyscale");
}
