const { sections, references } = await import(process.env.CONTENT ? "file:///" + process.env.CONTENT : "./content.mjs");

const strip = (s) => s.replace(/\*\*|\*/g, "");
const texts = [];
const walk = (b) => {
  if (typeof b === "string") texts.push(b);
  else if (b && typeof b === "object") {
    if (b.x) texts.push(b.x);
    if (b.note) texts.push(b.note);
    for (const k of ["items", "sub", "blocks", "rows"]) if (b[k]) walk(b[k]);
    if (Array.isArray(b)) b.forEach(walk);
  }
};
for (const sec of sections) walk(sec.blocks);
const body = strip(texts.flat(Infinity).join("\n"));

// reference keys: first-author surname (or organisation) + year
const keys = references.map((r) => {
  const t = strip(r);
  const year = (t.match(/\((\d{4})(?:, [A-Z][a-z]+ \d+)?\)|\(n\.d\.\)/) || [])[0];
  const y = year ? year.replace(/[()]/g, "").slice(0, 4) : "?";
  const first = t.split(/[,(.]/)[0].trim();
  return { first, y: t.includes("(n.d.)") ? "n.d." : y, t };
});

let missing = 0;
for (const k of keys) {
  const name = k.first.replace(/^Republic Act No\. 10173$/, "Republic Act No. 10173");
  const pat = new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[^()]{0,60}?\\(?" + k.y.replace(".", "\\."), "i");
  const alt = new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
  if (!pat.test(body) && !alt.test(body)) { missing++; console.log("REFERENCE NOT CITED:", name, k.y); }
}
console.log("references:", references.length, "| not cited:", missing);

// in-text author-year citations -> must have a reference
const cites = new Set();
for (const m of body.matchAll(/([A-ZÀ-Ý][\wÀ-ÿ’'\-.]*(?: (?:&|and) [A-ZÀ-Ý][\wÀ-ÿ’'\-]*)?(?: et al\.)?|Republic Act No\. 10173|Asian Development Bank(?: \[ADB\])?|ADB|Grab Philippines|United Nations|Kapean\.ph|Cavite State University|MongoDB, Inc\.|Meta Platforms, Inc\.|Commission on Higher Education(?: \[CHED\])?|CHED|ISO\/IEC)[ ,]*\((\d{4}|n\.d\.)\)/g)) cites.add(m[1] + " " + m[2]);
for (const m of body.matchAll(/\(([^()]*?\d{4}[^()]*?)\)/g)) {
  for (const part of m[1].split(";")) {
    const mm = part.trim().match(/^(.+?),\s*(\d{4}|n\.d\.)$/);
    if (mm) cites.add(mm[1] + " " + mm[2]);
  }
}
const refText = references.map(strip).join("\n");
let unmatched = 0;
for (const c of [...cites].sort()) {
  const [name, year] = [c.slice(0, c.lastIndexOf(" ")), c.slice(c.lastIndexOf(" ") + 1)];
  const sur = name.replace(/ et al\.$/, "").split(/ (?:&|and) /)[0].replace(/ \[.*\]$/, "");
  const ok = refText.includes(sur) || (/^ISO/.test(sur) && refText.includes("International Organization")) || (/^CHED/.test(sur) && refText.includes("Commission on Higher Education")) || (/^ADB/.test(sur) && refText.includes("Asian Development Bank")) || (/^Republic/.test(sur));
  if (!ok) { unmatched++; console.log("CITATION WITHOUT REFERENCE:", c); }
}
console.log("distinct in-text citations:", cites.size, "| without reference:", unmatched);
console.log("Hyzy cited:", /Hyzy et al\., 2022/.test(body), "| Javier cited:", (body.match(/Javier et al\., 2022/g) || []).length);
