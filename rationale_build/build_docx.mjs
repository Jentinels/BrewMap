import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  Document, Packer, Paragraph, TextRun, ImageRun, Table, TableRow, TableCell, WidthType,
  BorderStyle, AlignmentType, LevelFormat, ExternalHyperlink, ShadingType,
  VerticalAlign, TableLayoutType, UnderlineType,
} from "docx";
import { parseInline } from "./inline.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const { cover, sections, references } = await import(pathToFileURL(path.resolve(process.env.CONTENT || path.join(here, "content.mjs"))).href);
const outPath = process.argv[2];
if (!outPath) throw new Error("usage: node build_docx.mjs <output.docx>");

const FONT = "Arial";
const BODY = 22;            // 11 pt (half-points)
const TABLE_W = 9026;       // A4 width 11906 - 2 x 1440 margins

// ---------------------------------------------------------------- inline runs
function runs(text, o = {}) {
  const size = o.size ?? BODY;
  return parseInline(text).map((seg) => {
    const base = { text: seg.text, font: FONT, size, bold: o.bold || seg.bold, italics: o.italics || seg.italics, color: o.color };
    if (seg.link) {
      return new ExternalHyperlink({ link: seg.link, children: [new TextRun({ ...base, style: "Hyperlink" })] });
    }
    return new TextRun(base);
  });
}

// ----------------------------------------------------------------- paragraphs
const body = (x) => new Paragraph({ style: "BodyIndent", children: runs(x) });
const bodyFlat = (x) => new Paragraph({ style: "BodyFlat", children: runs(x) });
const h1 = (x) => new Paragraph({ style: "Heading1", children: [new TextRun({ text: x, font: FONT, size: BODY, bold: true })] });
const h2 = (x) => new Paragraph({ style: "Heading2", children: [new TextRun({ text: x, font: FONT, size: BODY, bold: true, italics: true })] });
const h3 = (x) => new Paragraph({ style: "Heading3", children: [new TextRun({ text: x, font: FONT, size: BODY, italics: true })] });

function bullets(items) {
  return items.map((x) => new Paragraph({ style: "ListText", numbering: { reference: "bul", level: 0 }, children: runs(x) }));
}
function numbered(ref, items) {
  const out = [];
  for (const it of items) {
    const text = typeof it === "string" ? it : it.x;
    out.push(new Paragraph({ style: "ListText", numbering: { reference: ref, level: 0 }, children: runs(text) }));
    if (typeof it !== "string" && it.sub) {
      for (const s of it.sub) {
        out.push(new Paragraph({ style: "ListText", numbering: { reference: ref, level: 1 }, children: runs(s) }));
      }
    }
  }
  return out;
}

// --------------------------------------------------------------------- tables
const thin = { style: BorderStyle.SINGLE, size: 4, color: "000000" };
const cellBorders = { top: thin, bottom: thin, left: thin, right: thin };

function dataTable(spec) {
  const fs_ = (spec.fontSize ?? 9) * 2;
  const total = spec.widths.reduce((a, b) => a + b, 0);
  const mk = (txt, w, { header = false, first = false, shade, keep = true } = {}) =>
    new TableCell({
      width: { size: w, type: WidthType.DXA },
      borders: cellBorders,
      verticalAlign: VerticalAlign.CENTER,
      shading: shade ? { type: ShadingType.CLEAR, fill: shade, color: "auto" } : undefined,
      margins: { top: 50, bottom: 50, left: 80, right: 80 },
      children: [new Paragraph({
        keepNext: keep,
        alignment: spec.center || header ? AlignmentType.CENTER : AlignmentType.LEFT,
        spacing: { before: 0, after: 0, line: 252 },
        children: runs(txt, { size: fs_, bold: header || first }),
      })],
    });
  const lastCol = spec.widths.length - 1;
  const rows = [
    new TableRow({ tableHeader: true, cantSplit: true, children: spec.header.map((h, i) => mk(h, spec.widths[i], { header: true, shade: "D9D9D9" })) }),
    ...spec.rows.map((r, ri) => new TableRow({
      cantSplit: true,
      children: r.map((c, i) => mk(c, spec.widths[i], {
        keep: ri < spec.rows.length - 1,
        first: !spec.center && i === 0,
        shade: spec.id === "compare" && i === lastCol ? "F2F2F2" : undefined,
      })),
    })),
  ];
  const out = [];
  if (spec.caption) {
    const m = spec.caption.match(/^(Table \d+\.)\s*(.*)$/);
    out.push(new Paragraph({
      style: "Caption", keepNext: true,
      alignment: spec.center ? AlignmentType.CENTER : AlignmentType.LEFT,
      children: m ? [new TextRun({ text: m[1] + " ", font: FONT, size: 20, bold: true }), new TextRun({ text: m[2], font: FONT, size: 20 })]
                  : [new TextRun({ text: spec.caption, font: FONT, size: 20, bold: true })],
    }));
  }
  out.push(new Table({
    width: { size: total, type: WidthType.DXA },
    columnWidths: spec.widths,
    alignment: spec.center ? AlignmentType.CENTER : AlignmentType.LEFT,
    layout: TableLayoutType.FIXED,
    rows,
  }));
  if (spec.note) {
    out.push(new Paragraph({ spacing: { before: 60, after: 160 }, children: runs(spec.note, { size: 18, italics: true }) }));
  } else {
    out.push(new Paragraph({ spacing: { before: 0, after: 120 }, children: [] }));
  }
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
const lineP = (text, { size = 20, bold = false, italics = false, color, underline } = {}) =>
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 0, line: 240 }, children: [
    new TextRun({ text, font: FONT, size, bold, italics, color, underline: underline ? { type: UnderlineType.SINGLE } : undefined }),
  ] });

function letterhead() {
  const centre = new TableCell({
    width: { size: 4426, type: WidthType.DXA }, borders: noBorders, verticalAlign: VerticalAlign.CENTER,
    children: [
      lineP("Republic of the Philippines"),
      lineP("CAVITE STATE UNIVERSITY", { size: 28, bold: true }),
      lineP("Don Severino de las Alas Campus", { bold: true }),
      lineP("Indang, Cavite"),
      lineP("(046) 483-9250"),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 0, line: 240 }, children: [
        new ExternalHyperlink({ link: "https://www.cvsu.edu.ph", children: [
          new TextRun({ text: "www.cvsu.edu.ph", font: FONT, size: 20, italics: true, style: "Hyperlink" }),
        ] }),
      ] }),
    ],
  });
  return new Table({
    width: { size: TABLE_W, type: WidthType.DXA }, columnWidths: [2300, 4426, 2300], layout: TableLayoutType.FIXED,
    borders: { ...noBorders, insideHorizontal: none, insideVertical: none },
    rows: [new TableRow({ children: [
      imageCell("logo_cvsu.png", 113, 100, AlignmentType.RIGHT, 2300),
      centre,
      imageCell("logo_bagong_pilipinas.png", 105, 100, AlignmentType.LEFT, 2300),
    ] })],
  });
}

function fieldRow(label, lines) {
  const underlined = lines.map((t) => new Paragraph({
    spacing: { before: 140, after: 0, line: 252 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "000000", space: 1 } },
    children: [new TextRun({ text: t, font: FONT, size: BODY })],
  }));
  return new TableRow({ cantSplit: true, children: [
    new TableCell({ width: { size: 2300, type: WidthType.DXA }, borders: noBorders, verticalAlign: VerticalAlign.TOP,
      margins: { top: 0, bottom: 0, left: 0, right: 100 },
      children: [new Paragraph({ spacing: { before: 140, after: 0, line: 252 }, children: [new TextRun({ text: label, font: FONT, size: BODY, bold: true })] })] }),
    new TableCell({ width: { size: 6726, type: WidthType.DXA }, borders: noBorders, children: underlined }),
  ] });
}

function fieldsTable() {
  return new Table({
    width: { size: TABLE_W, type: WidthType.DXA }, columnWidths: [2300, 6726], layout: TableLayoutType.FIXED,
    borders: { ...noBorders, insideHorizontal: none, insideVertical: none },
    rows: [
      fieldRow("Name of Students:", cover.students),
      fieldRow("Proposed Title:", cover.title),
      fieldRow("Area of Study (Based on CMO):", cover.area),
      fieldRow("CvSU Research Agenda:", cover.agenda),
      fieldRow("SDG:", cover.sdg),
    ],
  });
}

// ----------------------------------------------------------------- assemble
const children = [
  letterhead(),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 280, after: 100 }, children: [new TextRun({ text: "COLLEGE OF ENGINEERING AND INFORMATION TECHNOLOGY", font: FONT, size: BODY, bold: true })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 280 }, children: [new TextRun({ text: "Department of Information Technology", font: FONT, size: BODY, bold: true })] }),
  fieldsTable(),
  new Paragraph({ spacing: { before: 0, after: 120 }, children: [] }),
];

for (const sec of sections) {
  children.push(h1(sec.heading));
  for (const b of sec.blocks) {
    switch (b.t) {
      case "p": children.push(body(b.x)); break;
      case "p0": children.push(bodyFlat(b.x)); break;
      case "h2": children.push(h2(b.x)); break;
      case "h3": children.push(h3(b.x)); break;
      case "ul": children.push(...bullets(b.items)); break;
      case "ol": children.push(...numbered(b.ref, b.items)); break;
      case "table": children.push(...dataTable(b)); break;
      default: throw new Error("unknown block " + b.t);
    }
  }
}

children.push(h1("References"));
for (const r of references) {
  children.push(new Paragraph({ style: "RefEntry", children: runs(r, { size: 20 }) }));
}

// numbering configs: one bullet list and one decimal list per reference name
const decimalLevels = [
  { level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } },
  { level: 1, format: LevelFormat.LOWER_LETTER, text: "(%2)", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 1080, hanging: 360 } } } },
];
const numberingConfig = [
  { reference: "bul", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
  ...[...new Set(sections.flatMap((s) => s.blocks).filter((b) => b.t === "ol").map((b) => b.ref))].map((reference) => ({ reference, levels: decimalLevels })),
];

const doc = new Document({
  creator: cover.students.join("; "),
  title: cover.title.join(" ") + " – Rationale",
  description: "Rationale (CvSU CEIT, Department of Information Technology)",
  styles: {
    default: { document: { run: { font: FONT, size: BODY } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "BodyIndent", quickFormat: true,
        run: { font: FONT, size: BODY, bold: true, color: "000000" },
        paragraph: { spacing: { before: 280, after: 120 }, keepNext: true, keepLines: true, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "BodyIndent", quickFormat: true,
        run: { font: FONT, size: BODY, bold: true, italics: true, color: "000000" },
        paragraph: { spacing: { before: 200, after: 80 }, keepNext: true, keepLines: true, outlineLevel: 1 } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "BodyIndent", quickFormat: true,
        run: { font: FONT, size: BODY, italics: true, color: "000000" },
        paragraph: { spacing: { before: 140, after: 60 }, keepNext: true, keepLines: true, outlineLevel: 2 } },
      { id: "BodyIndent", name: "Body Indent", basedOn: "Normal", quickFormat: true,
        run: { font: FONT, size: BODY },
        paragraph: { alignment: AlignmentType.JUSTIFIED, indent: { firstLine: 720 }, spacing: { before: 0, after: 100, line: 264 } } },
      { id: "BodyFlat", name: "Body Flat", basedOn: "Normal", quickFormat: true,
        run: { font: FONT, size: BODY },
        paragraph: { alignment: AlignmentType.JUSTIFIED, spacing: { before: 0, after: 100, line: 264 } } },
      { id: "ListText", name: "List Text", basedOn: "Normal", quickFormat: true,
        run: { font: FONT, size: BODY },
        paragraph: { alignment: AlignmentType.JUSTIFIED, spacing: { before: 0, after: 60, line: 264 } } },
      { id: "Caption", name: "Caption", basedOn: "Normal", quickFormat: true,
        run: { font: FONT, size: 20 },
        paragraph: { spacing: { before: 120, after: 80 }, keepNext: true } },
      { id: "RefEntry", name: "Reference Entry", basedOn: "Normal", quickFormat: true,
        run: { font: FONT, size: 20 },
        paragraph: { alignment: AlignmentType.LEFT, indent: { left: 720, hanging: 720 }, spacing: { before: 0, after: 100, line: 264 } } },
    ],
    characterStyles: [
      { id: "Hyperlink", name: "Hyperlink", basedOn: "DefaultParagraphFont", run: { color: "0563C1", underline: { type: UnderlineType.SINGLE } } },
    ],
  },
  numbering: { config: numberingConfig },
  sections: [{
    properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
    children,
  }],
});

const buf = await Packer.toBuffer(doc);
fs.writeFileSync(outPath, buf);
console.log("wrote", outPath, buf.length, "bytes");
