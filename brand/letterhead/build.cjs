// Builds the A4 letterhead template: node build.cjs <out.docx>  (run render.cjs first)
const fs = require("fs");
const { Document, Packer, Paragraph, TextRun, ImageRun, Header, Footer, AlignmentType, TabStopType, BorderStyle,
  HorizontalPositionRelativeFrom, VerticalPositionRelativeFrom } = require(require("child_process").execSync("npm root -g").toString().trim() + "/docx");
const DIR = __dirname, OUT = process.argv[2] || `${DIR}/Baiden-Creatives-Letterhead.docx`;
const EMU = 9525; // per CSS px at 96 dpi
const art = (file, h, top) => new ImageRun({ type: "png", data: fs.readFileSync(`${DIR}/${file}`), transformation: { width: 794, height: h },
  floating: { horizontalPosition: { relative: HorizontalPositionRelativeFrom.PAGE, offset: 0 }, verticalPosition: { relative: VerticalPositionRelativeFrom.PAGE, offset: top * EMU }, behindDocument: true, allowOverlap: true } });

const SANS = "Arial", INK = "000000", GREY = "8A8A8A", FILL = "9A9A9A", W = 9638;
const t = (text, o = {}) => new TextRun({ text, font: SANS, size: o.size ?? 21, bold: o.bold, color: o.color ?? INK, characterSpacing: o.spacing });
const p = (runs, o = {}) => new Paragraph({ children: [].concat(runs), alignment: o.align, spacing: { after: o.after ?? 0, before: o.before ?? 0, line: o.line ?? 300 }, tabStops: o.tab ? [{ type: TabStopType.RIGHT, position: W }] : undefined, border: o.border, keepNext: o.keepNext, indent: o.indent });
const label = (s) => t(s.toUpperCase(), { size: 14, bold: true, color: GREY, spacing: 40 });
const ph = (s, o = {}) => t(s, { color: FILL, ...o });

const body = [
  p([label("Ref"), t("\t"), label("Date")], { tab: true, after: 60 }),
  p([ph("BC/LTR/0000"), t("\t"), ph("DD Month YYYY")], { tab: true, after: 480 }),
  p(label("To"), { after: 80 }),
  p(ph("Recipient name", { bold: true, color: "6F6F6F", size: 24 }), { after: 20 }),
  p(ph("Position / title"), { after: 20 }),
  p(ph("Organisation name"), { after: 20 }),
  p(ph("Address, City"), { after: 20 }),
  p(ph("Phone  ·  Email"), { after: 480 }),
  p([t("Subject: ", { bold: true }), ph("Write the subject of the letter here", { bold: true, color: "6F6F6F" })],
    { after: 360, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: INK, space: 8 } } }),
  p([t("Dear "), ph("Recipient name"), t(",")], { after: 240 }),
  ...[
    "Start the letter here. Say in one or two sentences why you are writing, so the reader knows straight away.",
    "Use the next paragraphs for the details: what you are proposing, what has been agreed, timelines, costs or anything the reader needs to act on. Keep each paragraph to one idea.",
    "Close with the next step you would like the reader to take and how to reach you. Replace every grey line on this page with your own text before sending.",
  ].map((s) => p(ph(s), { after: 240 })),
  p(t("Yours faithfully,"), { before: 120, after: 720, keepNext: true }),
  new Paragraph({ children: [], keepNext: true, indent: { right: W - 3400 }, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: INK, space: 1 } } }),
  p(ph("Full name", { bold: true, color: "6F6F6F", size: 24 }), { before: 80, after: 20, keepNext: true }),
  p([ph("Position"), t(", Baiden Creatives", { color: "555555" })]),
];

const doc = new Document({
  creator: "Baiden Creatives", title: "Baiden Creatives letterhead",
  styles: { default: { document: { run: { font: SANS, size: 21 } } } },
  sections: [{
    properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 2240, bottom: 2160, left: 1134, right: 1134, header: 0, footer: 0 } } },
    headers: { default: new Header({ children: [new Paragraph({ children: [art("head.png", 128, 0)] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ children: [art("foot.png", 122, 1123 - 122)] })] }) },
    children: body,
  }],
});
Packer.toBuffer(doc).then((b) => { fs.writeFileSync(OUT, b); console.log("wrote", OUT); });
