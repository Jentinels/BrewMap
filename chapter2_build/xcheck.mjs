import fs from "node:fs";
import JSZip from "jszip";
import mammoth from "mammoth";

// 1. package integrity of Chapter 2
const z = await JSZip.loadAsync(fs.readFileSync("C:/bmw/ch2.docx"));
const names = Object.keys(z.files);
const doc = await z.file("word/document.xml").async("string");
const rels = await z.file("word/_rels/document.xml.rels").async("string");
fs.writeFileSync("C:/bmw/chapter2_doc.xml", doc);
const ids = [...doc.matchAll(/(?:r:id|r:embed)="([^"]+)"/g)].map((m) => m[1]);
console.log("ch2 package: parts", names.length, "| folder entries", names.filter((n) => z.files[n].dir).length, "| rel ids", ids.length, "missing", ids.filter((i) => !rels.includes(`Id="${i}"`)).length, "| hyperlinks", (doc.match(/<w:hyperlink /g) || []).length, "| tables", (doc.match(/<w:tbl>/g) || []).length, "| header/footer parts (page numbers):", names.some((n) => /header|footer/.test(n)));

// 2. Table 2 identical in the rationale and in Chapter 2
const rat = await import("file:///C:/bmw/content.mjs");
const c2 = await import("file:///C:/bmw/content_ch2.mjs");
const tab = (mod) => JSON.stringify(mod.sections.flatMap((s) => s.blocks).find((b) => b.t === "table" && b.id === "compare").rows);
console.log("Table 2 rows identical in rationale and Chapter 2:", tab(rat) === tab(c2));

// 3. the same figures everywhere they appear
const text = {};
for (const [k, f] of [["ch1", "C:/bmw/ch1.docx"], ["ch2", "C:/bmw/ch2.docx"], ["rationale", "C:/bmw/rat.docx"]]) text[k] = (await mammoth.extractRawText({ path: f })).value;
const count = (v, t) => v.split(t).length - 1;
const toks = ["98.0 million", "83.8%", "137 million", "99.6%", "66.6%", "6.3 million", "89%", "18,600", "4,790", "68,699", "36 barangays", "3.69", "75.1", "100% functional", "50,000", "16,720", "0.078%", "0.053%", "46 online entrepreneurs", "94 patrons", "18 interviews", "pet-friendly"];
for (const t of toks) console.log(t.padEnd(24), Object.entries(text).map(([k, v]) => `${k}:${count(v, t)}`).join("  "));

// 4. wording that was fixed must not survive anywhere
const bad = ["explains how listings are verified", "delas Alas", "do not let users filter", "Aquino", "at the end of 2024 (Asian Development Bank"];
for (const b of bad) console.log("old wording:", b.padEnd(48), Object.entries(text).map(([k, v]) => `${k}:${count(v, b)}`).join("  "));
