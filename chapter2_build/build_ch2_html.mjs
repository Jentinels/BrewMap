// HTML twin of the Chapter 1 DOCX, used only to print the PDF copy with Edge.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parseInline } from "./inline.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const { cover, sections, references } = await import(pathToFileURL(path.resolve(process.env.CONTENT || path.join(here, "content_ch2.mjs"))).href);
const outPath = process.argv[2];
if (!outPath) throw new Error("usage: node build_ch2_html.mjs <out.html>");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const inline = (t) => parseInline(t).map((p) => {
  let h = esc(p.text);
  if (p.link) return `<a href="${esc(p.link)}">${h}</a>`;
  if (p.bold) h = `<b>${h}</b>`;
  if (p.italics) h = `<i>${h}</i>`;
  return h;
}).join("");

const list = (items, tag, cls = "") => {
  let h = `<${tag} class="${cls}">`;
  for (const it of items) {
    const text = typeof it === "string" ? it : it.x;
    h += `<li>${inline(text)}`;
    if (typeof it !== "string" && it.sub) h += `<ol class="alpha">${it.sub.map((s) => `<li>${inline(s)}</li>`).join("")}</ol>`;
    h += "</li>";
  }
  return h + `</${tag}>`;
};

let body = "";
body += `<section class="cover">
  <table class="lh"><tr>
    <td class="side r"><img src="assets/logo_cvsu.png" style="height:100px"></td>
    <td class="mid"><div style="font-size:10pt">Republic of the Philippines</div><div style="font-size:14pt;font-weight:bold">CAVITE STATE UNIVERSITY</div><div style="font-size:10pt;font-weight:bold">Don Severino de las Alas Campus</div><div style="font-size:10pt">Indang, Cavite</div></td>
    <td class="side l"><img src="assets/logo_bagong_pilipinas.png" style="height:100px"></td>
  </tr></table>
  <p class="c b" style="margin-top:14pt;margin-bottom:4pt">COLLEGE OF ENGINEERING AND INFORMATION TECHNOLOGY</p>
  <p class="c b" style="margin-bottom:75pt">Department of Information Technology</p>
  ${cover.title.map((t) => `<p class="c b" style="font-size:16pt;margin:0">${esc(t)}</p>`).join("")}
  <p class="c b" style="font-size:14pt;margin-top:30pt;margin-bottom:75pt">${esc(cover.chapter)}</p>
  <p class="c b" style="margin-bottom:4pt">Proponents</p>
  ${cover.students.map((n) => `<p class="c" style="margin:0">${esc(n)}</p>`).join("")}
  <p class="c" style="margin-top:35pt;margin-bottom:25pt">Course: ${esc(cover.course)}</p>
  <p class="c">${esc(cover.date)}</p>
</section>`;

body += `<section class="chap"><p class="c b" style="margin:0">${esc(cover.chapterHead[0])}</p><p class="c b" style="margin:0 0 12pt">${esc(cover.chapterHead[1])}</p>`;
for (const sec of sections) {
  body += `<h1>${esc(sec.heading)}</h1>`;
  for (const b of sec.blocks) {
    switch (b.t) {
      case "p": body += `<p class="ind">${inline(b.x)}</p>`; break;
      case "p0": body += `<p>${inline(b.x)}</p>`; break;
      case "h2": body += `<h2>${esc(b.x)}</h2>`; break;
      case "ul": body += list(b.items, "ul"); break;
      case "ol": body += list(b.items, "ol"); break;
      case "table": {
        const m = b.caption.match(/^(Table \d+\.)\s*(.*)$/);
        const sum = b.widths.reduce((x, y) => x + y, 0);
        const cols = b.widths.map((w) => `<col style="width:${((w / sum) * 100).toFixed(2)}%">`).join("");
        const head = "<thead><tr>" + b.header.map((x) => `<th>${inline(x)}</th>`).join("") + "</tr></thead>";
        const rows = b.rows.map((r) => "<tr>" + r.map((c, i) => `<td class="${i === 0 ? "first" : ""}${b.id === "compare" && i === r.length - 1 ? " hl" : ""}">${inline(c)}</td>`).join("") + "</tr>").join("");
        const wrap = b.keepTogether === false ? "tblwrap loose" : "tblwrap";
        body += `<div class="${wrap}"><p class="cap2"><b>${esc(m[1])}</b> ${esc(m[2])}</p><table class="data" style="font-size:${b.fontSize ?? 9}pt"><colgroup>${cols}</colgroup>${head}<tbody>${rows}</tbody></table>${b.note ? `<p class="tnote">${inline(b.note)}</p>` : '<div style="height:8pt"></div>'}</div>`;
        break;
      }
      case "term": body += `<p class="term"><b>${esc(b.term)}</b> – ${inline(b.x)}</p>`; break;
      case "figure": {
        body += `<div class="fig"><img src="${b.file}" style="width:${b.w}in"><p class="cap"><b>${esc(b.caption.split(". ")[0])}.</b> ${esc(b.caption.split(". ").slice(1).join(". "))}</p></div>`;
        break;
      }
      default: throw new Error("unknown block " + b.t);
    }
  }
}
body += `</section><section class="refs"><h1 class="c">References</h1>${references.map((r) => `<p class="ref">${inline(r)}</p>`).join("")}</section>`;

const css = `
@page { size: A4; margin: 1in 1in 1in 1.5in; }
html, body { margin: 0; padding: 0; }
body { font-family: Arial, Helvetica, sans-serif; font-size: 12pt; color: #000; }
.c { text-align: center; } .b { font-weight: bold; } .i { font-style: italic; }
p { margin: 0; line-height: 2; text-align: justify; }
p.ind { text-indent: 0.5in; }
h1 { font-size: 12pt; font-weight: bold; margin: 12pt 0 6pt; line-height: 1.15; break-after: avoid; }
h2 { font-size: 12pt; font-weight: bold; font-style: italic; margin: 10pt 0 4pt; line-height: 1.15; break-after: avoid; }
ul, ol { margin: 0 0 4pt; padding-left: 0.5in; text-align: left; }
li { line-height: 1.5; margin-bottom: 4pt; }
ol.alpha { list-style-type: lower-alpha; padding-left: 0.4in; margin: 2pt 0 0; }
ol.alpha li::marker { content: "(" counter(list-item, lower-alpha) ") "; }
p.term { line-height: 1.5; margin-bottom: 4pt; text-align: left; }
.cover { page-break-after: always; }
.lh { width: 100%; border-collapse: collapse; }
.lh td { padding: 0; vertical-align: middle; text-align: center; }
.lh td.side { width: 22%; } .lh td.r { text-align: right; } .lh td.l { text-align: left; }
.lh td.mid { line-height: 1.15; }
.cover p { line-height: 1.15; }
.fig { break-before: page; break-inside: avoid; text-align: center; }
.fig img { display: block; margin: 0 auto 6pt; }
p.cap { text-align: center; line-height: 1.15; font-size: 11pt; }
.refs { break-before: page; }
p.ref { text-align: left; padding-left: 0.5in; text-indent: -0.5in; overflow-wrap: anywhere; }
a { color: #0563C1; text-decoration: underline; }
p.cap2 { text-align: left; line-height: 1.2; font-size: 11pt; margin: 8pt 0 4pt; break-after: avoid; }
table.data { width: 100%; border-collapse: collapse; table-layout: fixed; }
.tblwrap { break-inside: avoid; } .tblwrap.loose { break-inside: auto; }
thead { display: table-header-group; }
table.data th, table.data td { border: 0.5pt solid #000; padding: 2.5pt 3.5pt; line-height: 1.2; vertical-align: middle; overflow-wrap: anywhere; text-align: left; }
table.data th { background: #D9D9D9; text-align: center; font-weight: bold; }
table.data td.first { font-weight: bold; } table.data td.hl { background: #F2F2F2; }
table.data tr { break-inside: avoid; }
p.tnote { text-align: left; line-height: 1.2; font-size: 10pt; font-style: italic; margin: 3pt 0 8pt; }

.chap { }
`;
fs.writeFileSync(outPath, `<!doctype html><html><head><meta charset="utf-8"><title>BrewMap – Chapter 2: Review of Related Literature and Studies</title><style>${css}</style></head><body>${body}</body></html>`);
console.log("wrote", outPath);
