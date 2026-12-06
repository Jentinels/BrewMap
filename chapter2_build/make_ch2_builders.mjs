// Creates the Chapter 2 builders from the Chapter 1 builders and applies two wording fixes to content_ch2.mjs.
import fs from "node:fs";
const P = (file, pairs) => {
  let s = fs.readFileSync(file, "utf8");
  for (const [a, b] of pairs) {
    if (!s.includes(a)) throw new Error(file + " anchor missing: " + a.slice(0, 80));
    s = s.replace(a, () => b);
  }
  fs.writeFileSync(file, s);
};

P("content_ch2.mjs", [
  ["and richer digital information such as photos, menus, and reviews improves conversion for local restaurants (Han et al., 2026).",
   "and the step from clicks to visit intentions is stronger when local restaurants provide richer digital information such as photos, menus, and reviews (Han et al., 2026)."],
  ["This fits the guideline of the Commission on Higher Education (CHED, 2015) that an Information Technology capstone project should significantly address an existing problem or need and should focus on the infrastructure, application, or processes involved in introducing a computing solution.",
   "This fits the guideline that an Information Technology capstone project should significantly address an existing problem or need and should focus on the infrastructure, application, or processes involved in introducing a computing solution (Commission on Higher Education, 2015)."],
]);

// ---------------- DOCX
let d = fs.readFileSync("build_ch1_docx.mjs", "utf8");
const R = (a, b) => { if (!d.includes(a)) throw new Error("docx anchor: " + a.slice(0, 80)); d = d.replace(a, () => b); };
R("content_ch1.mjs", "content_ch2.mjs");
R("build_ch1_docx.mjs <output.docx>", "build_ch2_docx.mjs <output.docx>");
R("BorderStyle, AlignmentType, LevelFormat, ExternalHyperlink, VerticalAlign,", "BorderStyle, AlignmentType, LevelFormat, ExternalHyperlink, VerticalAlign, ShadingType,");
R("// ---------------------------------------------------------------------- cover", fs.readFileSync("snip_docx_tables.txt", "utf8") + "// ---------------------------------------------------------------------- cover");
R(`      case "term": children.push(term(b)); break;`, `      case "term": children.push(term(b)); break;\n      case "table": children.push(...dataTable(b)); break;`);
R(`text: "CHAPTER 1", font: FONT`, `text: cover.chapterHead[0], font: FONT`);
R(`text: "INTRODUCTION", font: FONT`, `text: cover.chapterHead[1], font: FONT`);
R(`" – Chapter 1: Introduction"`, `" – Chapter 2: Review of Related Literature and Studies"`);
R(`"Chapter 1 (Introduction), CvSU CEIT, Department of Information Technology"`, `"Chapter 2 (Review of Related Literature and Studies), CvSU CEIT, Department of Information Technology"`);
fs.writeFileSync("build_ch2_docx.mjs", d);

// ---------------- HTML
let h = fs.readFileSync("build_ch1_html.mjs", "utf8");
const H = (a, b) => { if (!h.includes(a)) throw new Error("html anchor: " + a.slice(0, 80)); h = h.replace(a, () => b); };
H("content_ch1.mjs", "content_ch2.mjs");
H("build_ch1_html.mjs <out.html>", "build_ch2_html.mjs <out.html>");
H(`<p class="c b" style="margin:0">CHAPTER 1</p><p class="c b" style="margin:0 0 12pt">INTRODUCTION</p>`, "<p class=\"c b\" style=\"margin:0\">${esc(cover.chapterHead[0])}</p><p class=\"c b\" style=\"margin:0 0 12pt\">${esc(cover.chapterHead[1])}</p>");
H("BrewMap – Chapter 1: Introduction", "BrewMap – Chapter 2: Review of Related Literature and Studies");
H(`      case "term":`, fs.readFileSync("snip_html_table.txt", "utf8") + `      case "term":`);
H("a { color: #0563C1; text-decoration: underline; }", "a { color: #0563C1; text-decoration: underline; }\n" + fs.readFileSync("snip_html_css.txt", "utf8"));
fs.writeFileSync("build_ch2_html.mjs", h);
console.log("chapter 2 builders created; wording fixes applied");
