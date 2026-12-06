import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  Document, Packer, Paragraph, TextRun, ImageRun, Table, TableRow, TableCell, WidthType,
  BorderStyle, AlignmentType, LevelFormat, ExternalHyperlink, VerticalAlign, ShadingType,
  TableLayoutType, UnderlineType,
} from "docx";
import { parseInline } from "./inline.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const { cover, sections, references } = await import(pathToFileURL(path.resolve(process.env.CONTENT || path.join(here, "content_ch2.mjs"))).href);
const outPath = process.argv[2];
if (!outPath) throw new Error("usage: node build_ch2_docx.mjs <output.docx>");

const FONT = "Arial";
const BODY = 24;                 // 12 pt
const DOUBLE = 480;              // double spacing
const LIST = 360;                // 1.5 spacing inside lists
const PAGE_W = 11906, PAGE_H = 16838;
const M_LEFT = 2160, M_RIGHT = 1440, M_TOP = 1440, M_BOTTOM = 1440;   // 1.5 in binding margin, 1 in elsewhere
const TEXT_W = PAGE_W - M_LEFT - M_RIGHT;                              // 8306

// ---------------------------------------------------------------- inline runs
function runs(text, o = {}) {
  const size = o.size ?? BODY;
  return parseInline(text).map((seg) => {
    const base = { text: seg.text, font: FONT, size, bold: o.bold || seg.bold, italics: o.italics || seg.italics, color: o.color };
    if (seg.link) return new ExternalHyperlink({ link: seg.link, children: [new TextRun({ ...base, style: "Hyperlink" })] });
    return new TextRun(base);
  });
}

// ----------------------------------------------------------------- paragraphs
const body = (x) => new Paragraph({ style: "BodyIndent", children: runs(x) });
const bodyFlat = (x) => new Paragraph({ style: "BodyFlat", children: runs(x) });
const h1 = (x) => new Paragraph({ style: "Heading1", children: [new TextRun({ text: x, font: FONT, size: BODY, bold: true })] });
const h2 = (x) => new Paragraph({ style: "Heading2", children: [new TextRun({ text: x, font: FONT, size: BODY, bold: true, italics: true })] });
const term = (b) => new Paragraph({ style: "ListText", children: [new TextRun({ text: b.term, font: FONT, size: BODY, bold: true }), new TextRun({ text: " – ", font: FONT, size: BODY }), ...runs(b.x)] });

const bullets = (items) => items.map((x) => new Paragraph({ style: "ListText", numbering: { reference: "bul", level: 0 }, children: runs(x) }));
function numbered(ref, items) {
  const out = [];
  for (const it of items) {
    const text = typeof it === "string" ? it : it.x;
    out.push(new Paragraph({ style: "ListText", numbering: { reference: ref, level: 0 }, children: runs(text) }));
    if (typeof it !== "string" && it.sub) for (const s of it.sub) out.push(new Paragraph({ style: "ListText", numbering: { reference: ref, level: 1 }, children: runs(s) }));
  }
  return out;
}

function figure(b) {
  const data = fs.readFileSync(path.join(here, b.file));
  const w = data.readUInt32BE(16), h = data.readUInt32BE(20);
  const widthPx = Math.round(b.w * 96), heightPx = Math.round(widthPx * h / w);
  const m = b.caption.match(/^(Figure \d+\.)\s*(.*)$/);
  return [
    new Paragraph({ pageBreakBefore: true, alignment: AlignmentType.CENTER, spacing: { before: 0, after: 120, line: 240 }, keepNext: true, children: [
      new ImageRun({ type: "png", data, transformation: { width: widthPx, height: heightPx }, altText: { title: b.caption, description: b.alt, name: b.file } }),
    ] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 120, line: 276 }, children: [
      new TextRun({ text: m[1] + " ", font: FONT, size: 22, bold: true }), new TextRun({ text: m[2], font: FONT, size: 22 }),
    ] }),
  ];
}

// --------------------------------------------------------------------- tables
const thin = { style: BorderStyle.SINGLE, size: 4, color: "000000" };
const cellBorders = { top: thin, bottom: thin, left: thin, right: thin };
function dataTable(spec) {
  const sz = (spec.fontSize ?? 9) * 2;
  const total = spec.widths.reduce((a, b) => a + b, 0);
  const mk = (txt, w, { header = false, first = false, shade, keep = true } = {}) =>
    new TableCell({
      width: { size: w, type: WidthType.DXA }, borders: cellBorders, verticalAlign: VerticalAlign.CENTER,
      shading: shade ? { type: ShadingType.CLEAR, fill: shade, color: "auto" } : undefined,
      margins: { top: 50, bottom: 50, left: 70, right: 70 },
      children: [new Paragraph({ keepNext: keep, alignment: header ? AlignmentType.CENTER : AlignmentType.LEFT, spacing: { before: 0, after: 0, line: 240 }, children: runs(txt, { size: sz, bold: header || first }) })],
    });
  const rows = [
    new TableRow({ tableHeader: true, cantSplit: true, children: spec.header.map((h, i) => mk(h, spec.widths[i], { header: true, shade: "D9D9D9" })) }),
    ...spec.rows.map((r, ri) => new TableRow({ cantSplit: true, children: r.map((c, i) => mk(c, spec.widths[i], { keep: spec.keepTogether !== false && (ri < spec.rows.length - 1 || !!spec.note), first: i === 0, shade: spec.id === "compare" && i === spec.widths.length - 1 ? "F2F2F2" : undefined })) })),
  ];
  const out = [];
  if (spec.caption) {
    const m = spec.caption.match(/^(Table \d+\.)\s*(.*)$/);
    out.push(new Paragraph({ keepNext: true, spacing: { before: 160, after: 80, line: 276 }, children: [new TextRun({ text: m[1] + " ", font: FONT, size: 22, bold: true }), new TextRun({ text: m[2], font: FONT, size: 22 })] }));
  }
  out.push(new Table({ width: { size: total, type: WidthType.DXA }, columnWidths: spec.widths, layout: TableLayoutType.FIXED, rows }));
  out.push(spec.note
    ? new Paragraph({ spacing: { before: 60, after: 200, line: 240 }, children: runs(spec.note, { size: 20, italics: true }) })
    : new Paragraph({ spacing: { before: 0, after: 160 }, children: [] }));
  return out;
}

// ---------------------------------------------------------------------- cover
const none = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const noBorders = { top: none, bottom: none, left: none, right: none };

function imageCell(file, w, h, align, width) {
  const data = fs.readFileSync(path.join(here, "assets", file));
  return new TableCell({
    width: { size: width, type: WidthType.DXA }, borders: noBorders, verticalAlign: VerticalAlign.CENTER,
    children: [new Paragraph({ alignment: align, spacing: { before: 0, after: 0 }, children: [
      new ImageRun({ type: "png", data, transformation: { width: w, height: h },
        altText: { title: file, description: file.includes("cvsu") ? "Cavite State University seal" : "Bagong Pilipinas logo", name: file } }),
    ] })],
  });
}
const lineP = (text, { size = 22, bold = false, italics = false, before = 0, after = 0 } = {}) =>
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before, after, line: 276 }, children: [new TextRun({ text, font: FONT, size, bold, italics })] });

function letterhead() {
  const sideW = 1900, midW = TEXT_W - 2 * sideW;
  const centre = new TableCell({
    width: { size: midW, type: WidthType.DXA }, borders: noBorders, verticalAlign: VerticalAlign.CENTER,
    children: [
      lineP("Republic of the Philippines", { size: 20 }),
      lineP("CAVITE STATE UNIVERSITY", { size: 28, bold: true }),
      lineP("Don Severino de las Alas Campus", { size: 20, bold: true }),
      lineP("Indang, Cavite", { size: 20 }),
    ],
  });
  return new Table({
    width: { size: TEXT_W, type: WidthType.DXA }, columnWidths: [sideW, midW, sideW], layout: TableLayoutType.FIXED,
    borders: { ...noBorders, insideHorizontal: none, insideVertical: none },
    rows: [new TableRow({ children: [
      imageCell("logo_cvsu.png", 113, 100, AlignmentType.RIGHT, sideW),
      centre,
      imageCell("logo_bagong_pilipinas.png", 105, 100, AlignmentType.LEFT, sideW),
    ] })],
  });
}

const coverChildren = [
  letterhead(),
  lineP("COLLEGE OF ENGINEERING AND INFORMATION TECHNOLOGY", { bold: true, before: 280, after: 80 }),
  lineP("Department of Information Technology", { bold: true, after: 1500 }),
  ...cover.title.map((t, i) => lineP(t, { size: 32, bold: true, after: i === cover.title.length - 1 ? 600 : 0 })),
  lineP(cover.chapter, { size: 28, bold: true, after: 1500 }),
  lineP("Proponents", { bold: true, after: 80 }),
  ...cover.students.map((n) => lineP(n)),
  lineP("Course: " + cover.course, { before: 700, after: 500 }),
  lineP(cover.date),
];

// ----------------------------------------------------------------- assemble
const children = [
  new Paragraph({ pageBreakBefore: true, alignment: AlignmentType.CENTER, spacing: { before: 0, after: 0, line: 276 }, children: [new TextRun({ text: cover.chapterHead[0], font: FONT, size: BODY, bold: true })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 240, line: 276 }, children: [new TextRun({ text: cover.chapterHead[1], font: FONT, size: BODY, bold: true })] }),
];

for (const sec of sections) {
  children.push(h1(sec.heading));
  for (const b of sec.blocks) {
    switch (b.t) {
      case "p": children.push(body(b.x)); break;
      case "p0": children.push(bodyFlat(b.x)); break;
      case "h2": children.push(h2(b.x)); break;
      case "ul": children.push(...bullets(b.items)); break;
      case "ol": children.push(...numbered(b.ref, b.items)); break;
      case "term": children.push(term(b)); break;
      case "table": children.push(...dataTable(b)); break;
      case "figure": children.push(...figure(b)); break;
      default: throw new Error("unknown block " + b.t);
    }
  }
}

children.push(new Paragraph({ style: "Heading1", pageBreakBefore: true, alignment: AlignmentType.CENTER, children: [new TextRun({ text: "References", font: FONT, size: BODY, bold: true })] }));
for (const r of references) children.push(new Paragraph({ style: "RefEntry", children: runs(r) }));

const decimalLevels = [
  { level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } },
  { level: 1, format: LevelFormat.LOWER_LETTER, text: "(%2)", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 1200, hanging: 480 } } } },
];
const numberingConfig = [
  { reference: "bul", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
  ...[...new Set(sections.flatMap((s) => s.blocks).filter((b) => b.t === "ol").map((b) => b.ref))].map((reference) => ({ reference, levels: decimalLevels })),
];

const doc = new Document({
  creator: cover.students.join("; "),
  title: cover.title.join(" ") + " – Chapter 2: Review of Related Literature and Studies",
  description: "Chapter 2 (Review of Related Literature and Studies), CvSU CEIT, Department of Information Technology",
  styles: {
    default: { document: { run: { font: FONT, size: BODY } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "BodyIndent", quickFormat: true,
        run: { font: FONT, size: BODY, bold: true, color: "000000" },
        paragraph: { spacing: { before: 240, after: 120, line: 276 }, keepNext: true, keepLines: true, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "BodyIndent", quickFormat: true,
        run: { font: FONT, size: BODY, bold: true, italics: true, color: "000000" },
        paragraph: { spacing: { before: 200, after: 80, line: 276 }, keepNext: true, keepLines: true, outlineLevel: 1 } },
      { id: "BodyIndent", name: "Body Indent", basedOn: "Normal", quickFormat: true,
        run: { font: FONT, size: BODY },
        paragraph: { alignment: AlignmentType.JUSTIFIED, indent: { firstLine: 720 }, spacing: { before: 0, after: 0, line: DOUBLE } } },
      { id: "BodyFlat", name: "Body Flat", basedOn: "Normal", quickFormat: true,
        run: { font: FONT, size: BODY },
        paragraph: { alignment: AlignmentType.JUSTIFIED, spacing: { before: 0, after: 0, line: DOUBLE } } },
      { id: "ListText", name: "List Text", basedOn: "Normal", quickFormat: true,
        run: { font: FONT, size: BODY },
        paragraph: { alignment: AlignmentType.LEFT, spacing: { before: 0, after: 80, line: LIST } } },
      { id: "RefEntry", name: "Reference Entry", basedOn: "Normal", quickFormat: true,
        run: { font: FONT, size: BODY },
        paragraph: { alignment: AlignmentType.LEFT, indent: { left: 720, hanging: 720 }, spacing: { before: 0, after: 0, line: DOUBLE } } },
    ],
    characterStyles: [
      { id: "Hyperlink", name: "Hyperlink", basedOn: "DefaultParagraphFont", run: { color: "0563C1", underline: { type: UnderlineType.SINGLE } } },
    ],
  },
  numbering: { config: numberingConfig },
  sections: [{
    properties: { page: { size: { width: PAGE_W, height: PAGE_H }, margin: { top: M_TOP, right: M_RIGHT, bottom: M_BOTTOM, left: M_LEFT } } },
    children: [...coverChildren, ...children],
  }],
});

const buf = await Packer.toBuffer(doc);
fs.writeFileSync(outPath, buf);
console.log("wrote", outPath, buf.length, "bytes");
