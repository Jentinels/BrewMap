import fs from "node:fs";
const P = (file, pairs) => { let s = fs.readFileSync(file, "utf8"); for (const [a, b] of pairs) { if (!s.includes(a)) throw new Error(file + " anchor missing: " + a.slice(0, 80)); s = s.replace(a, () => b); } fs.writeFileSync(file, s); };
// Table 1 may break between rows (header repeats); Table 2 stays whole with its note
P("content_ch2.mjs", [['{ t: "table", id: "matrix", widths: [1250, 1350, 1500, 1356, 1700, 1150], fontSize: 8,', '{ t: "table", id: "matrix", keepTogether: false, widths: [1250, 1350, 1500, 1356, 1700, 1150], fontSize: 8,']]);
P("build_ch2_docx.mjs", [["keep: ri < spec.rows.length - 1 && spec.keepTogether !== false,", "keep: spec.keepTogether !== false && (ri < spec.rows.length - 1 || !!spec.note),"]]);
P("build_ch2_html.mjs", [
  ['const head = "<tr>" + b.header.map((x) => `<th>${inline(x)}</th>`).join("") + "</tr>";', 'const head = "<thead><tr>" + b.header.map((x) => `<th>${inline(x)}</th>`).join("") + "</tr></thead>";'],
  ['body += `<p class="cap2"><b>${esc(m[1])}</b> ${esc(m[2])}</p><table class="data" style="font-size:${b.fontSize ?? 9}pt"><colgroup>${cols}</colgroup>${head}${rows}</table>${b.note ? `<p class="tnote">${inline(b.note)}</p>` : \'<div style="height:8pt"></div>\'}`;',
   'const wrap = b.keepTogether === false ? "tblwrap loose" : "tblwrap";\n        body += `<div class="${wrap}"><p class="cap2"><b>${esc(m[1])}</b> ${esc(m[2])}</p><table class="data" style="font-size:${b.fontSize ?? 9}pt"><colgroup>${cols}</colgroup>${head}<tbody>${rows}</tbody></table>${b.note ? `<p class="tnote">${inline(b.note)}</p>` : \'<div style="height:8pt"></div>\'}</div>`;'],
  ["table.data { width: 100%; border-collapse: collapse; table-layout: fixed; break-inside: avoid; }", "table.data { width: 100%; border-collapse: collapse; table-layout: fixed; }\n.tblwrap { break-inside: avoid; } .tblwrap.loose { break-inside: auto; }\nthead { display: table-header-group; }"],
]);
console.log("table behaviour patched");
