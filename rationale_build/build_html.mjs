import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parseInline } from "./inline.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const { cover, sections, references } = await import(pathToFileURL(path.resolve(process.env.CONTENT || path.join(here, "content.mjs"))).href);
const outPath = process.argv[2];
if (!outPath) throw new Error("usage: node build_html.mjs <output.html>");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const inline = (t) => parseInline(t).map((s) => {
  const e = esc(s.text);
  if (s.link) return `<a href="${s.link}">${e}</a>`;
  if (s.bold) return `<b>${e}</b>`;
  if (s.italics) return `<i>${e}</i>`;
  return e;
}).join("");
const img = (f) => "data:image/png;base64," + fs.readFileSync(path.join(here, "assets", f)).toString("base64");

function table(spec) {
  const total = spec.widths.reduce((a, b) => a + b, 0);
  const pct = (w) => ((w / total) * 100).toFixed(2) + "%";
  const cols = spec.widths.map((w) => `<col style="width:${pct(w)}">`).join("");
  const head = `<tr>${spec.header.map((h) => `<th>${inline(h)}</th>`).join("")}</tr>`;
  const last = spec.widths.length - 1;
  const rows = spec.rows.map((r) => `<tr>${r.map((c, i) => {
    const cls = [spec.center ? "c" : "", !spec.center && i === 0 ? "first" : "", spec.id === "compare" && i === last ? "hl" : ""].filter(Boolean).join(" ");
    return `<td class="${cls}">${inline(c)}</td>`;
  }).join("")}</tr>`).join("");
  const m = spec.caption && spec.caption.match(/^(Table \d+\.)\s*(.*)$/);
  const cap = spec.caption ? `<p class="caption${spec.center ? " c" : ""}"><b>${esc(m ? m[1] : spec.caption)}</b>${m ? " " + esc(m[2]) : ""}</p>` : "";
  const widthCss = `width:${((total / 9026) * 100).toFixed(2)}%;` + (spec.center ? "margin:0 auto;" : "");
  return `${cap}<table class="data" style="${widthCss}font-size:${spec.fontSize ?? 9}pt"><colgroup>${cols}</colgroup>${head}${rows}</table>${spec.note ? `<p class="tnote">${inline(spec.note)}</p>` : `<div class="gap"></div>`}`;
}

function list(b) {
  if (b.t === "ul") return `<ul>${b.items.map((i) => `<li>${inline(i)}</li>`).join("")}</ul>`;
  return `<ol>${b.items.map((i) => {
    if (typeof i === "string") return `<li>${inline(i)}</li>`;
    return `<li>${inline(i.x)}<ol class="sub">${i.sub.map((s) => `<li>${inline(s)}</li>`).join("")}</ol></li>`;
  }).join("")}</ol>`;
}

function block(b) {
  switch (b.t) {
    case "p": return `<p class="body">${inline(b.x)}</p>`;
    case "p0": return `<p class="flat">${inline(b.x)}</p>`;
    case "h2": return `<h2>${esc(b.x)}</h2>`;
    case "h3": return `<h3>${esc(b.x)}</h3>`;
    case "ul": case "ol": return list(b);
    case "table": return table(b);
    default: throw new Error("unknown block " + b.t);
  }
}

const lines = (arr) => arr.map((t) => `<div class="ul">${esc(t)}</div>`).join("");
const field = (label, arr) => `<tr><td class="lab">${esc(label)}</td><td>${lines(arr)}</td></tr>`;

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>${esc(cover.title.join(" "))} – Rationale (CvSU CEIT, Department of Information Technology)</title>
<style>
  @page { size: A4; margin: 25.4mm; }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; }
  body { font-family: Arial, Helvetica, sans-serif; font-size: 11pt; line-height: 13.9pt; color: #000; }
  a { color: #0563C1; text-decoration: underline; }
  .letterhead { width: 100%; border-collapse: collapse; }
  .letterhead td { padding: 0; vertical-align: middle; }
  .letterhead .mid { text-align: center; line-height: 12pt; font-size: 10pt; }
  .letterhead .mid .name { font-size: 14pt; font-weight: bold; line-height: 17pt; }
  .letterhead .mid .campus { font-weight: bold; }
  .letterhead .mid a { font-style: italic; }
  .letterhead img.seal { width: 113px; height: 100px; display: block; margin-left: auto; }
  .letterhead img.bp { width: 105px; height: 100px; display: block; }
  .college { text-align: center; font-weight: bold; margin: 14pt 0 5pt; }
  .dept { text-align: center; font-weight: bold; margin: 0 0 14pt; }
  table.fields { width: 100%; border-collapse: collapse; table-layout: fixed; }
  table.fields td { padding: 0; vertical-align: top; }
  table.fields td.lab { width: 25.5%; font-weight: bold; vertical-align: top; padding-top: 7pt; line-height: 12.6pt; padding-right: 5pt; }
  table.fields tr { break-inside: avoid; }
  .ul { border-bottom: 0.75pt solid #000; margin-top: 7pt; line-height: 12.6pt; padding-bottom: 0.5pt; }
  .labspace { height: 6pt; }
  h1 { font-size: 11pt; font-weight: bold; margin: 14pt 0 6pt; break-after: avoid; }
  h2 { font-size: 11pt; font-weight: bold; font-style: italic; margin: 10pt 0 4pt; break-after: avoid; }
  h3 { font-size: 11pt; font-weight: normal; font-style: italic; margin: 7pt 0 3pt; break-after: avoid; }
  p.body { text-align: justify; text-indent: 0.5in; margin: 0 0 5pt; }
  p.flat { text-align: justify; margin: 0 0 5pt; }
  ul, ol { margin: 0 0 5pt; padding-left: 0.5in; text-align: justify; }
  li { margin: 0 0 3pt; padding-left: 0; }
  ol.sub { margin: 4pt 0 0; padding-left: 0.3in; }
  ol.sub > li::marker { content: "(" counter(list-item, lower-alpha) ") "; }
  ol.sub { list-style-type: lower-alpha; }
  p.caption { font-size: 10pt; margin: 6pt 0 4pt; break-after: avoid; }
  p.caption.c { text-align: center; }
  table.data { border-collapse: collapse; table-layout: fixed; margin-top: 0; break-inside: avoid; }
  table.data th, table.data td { border: 0.5pt solid #000; padding: 2.5pt 4pt; line-height: 1.22; vertical-align: middle; overflow-wrap: anywhere; }
  table.data th { background: #D9D9D9; text-align: center; font-weight: bold; }
  table.data td.c { text-align: center; }
  table.data td.first { font-weight: bold; }
  table.data td.hl { background: #F2F2F2; }
  table.data tr { break-inside: avoid; }
  p.tnote { font-size: 9pt; font-style: italic; margin: 3pt 0 8pt; }
  .gap { height: 6pt; }
  p.ref { font-size: 10pt; line-height: 12.7pt; padding-left: 0.5in; text-indent: -0.5in; margin: 0 0 5pt; text-align: left; overflow-wrap: anywhere; }
</style></head>
<body>
<table class="letterhead"><colgroup><col style="width:25.5%"><col style="width:49%"><col style="width:25.5%"></colgroup><tr>
  <td><img class="seal" src="${img("logo_cvsu.png")}" alt="Cavite State University seal"></td>
  <td class="mid"><div>Republic of the Philippines</div><div class="name">CAVITE STATE UNIVERSITY</div><div class="campus">Don Severino de las Alas Campus</div><div>Indang, Cavite</div><div>(046) 483-9250</div><div><a href="https://www.cvsu.edu.ph">www.cvsu.edu.ph</a></div></td>
  <td><img class="bp" src="${img("logo_bagong_pilipinas.png")}" alt="Bagong Pilipinas logo"></td>
</tr></table>
<div class="college">COLLEGE OF ENGINEERING AND INFORMATION TECHNOLOGY</div>
<div class="dept">Department of Information Technology</div>
<table class="fields">
${field("Name of Students:", cover.students)}
${field("Proposed Title:", cover.title)}
${field("Area of Study (Based on CMO):", cover.area)}
${field("CvSU Research Agenda:", cover.agenda)}
${field("SDG:", cover.sdg)}
</table>
<div class="labspace"></div>
${sections.map((s) => `<h1>${esc(s.heading)}</h1>${s.blocks.map(block).join("\n")}`).join("\n")}
<h1>References</h1>
${references.map((r) => `<p class="ref">${inline(r)}</p>`).join("\n")}
</body></html>`;

fs.writeFileSync(outPath, html);
console.log("wrote", outPath, html.length, "chars");
