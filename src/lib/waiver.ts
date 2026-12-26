import { readFile } from "node:fs/promises";
import { join } from "node:path";
import fontkit from "@pdf-lib/fontkit";
import { PDFDocument, StandardFonts, type PDFFont } from "pdf-lib";
import { SPONSOR, longDate } from "./waiver-text.ts";
import type { SignedWaiver } from "./store.ts";

const asset = (name: string) => readFile(join(process.cwd(), "assets", name));

const BLANKS = {
  activity: { x: 59, y: 705, width: 118 },
  date: { x: 349, y: 705, width: 117 },
  sponsor: { x: 121, y: 690.5, width: 143 },
  day: { x: 118, y: 127.3, width: 50 },
  month: { x: 206, y: 127.3, width: 92 },
  year: { x: 320, y: 127.3, width: 30 },
  signature: { x: 234, y: 104.8, width: 122 },
  name: { x: 376, y: 104.8, width: 123 },
  guardianSignature: { x: 261, y: 82.3, width: 100 },
  guardianName: { x: 378, y: 82.3, width: 123 },
  stamp: { x: 54, y: 40, width: 500 },
};

export async function buildWaivers(waivers: Omit<SignedWaiver, "userId">[]) {
  const pdf = await PDFDocument.create();
  pdf.registerFontkit(fontkit);
  const [form] = await pdf.embedPdf(await asset("waiver.pdf"), [1]);
  const covers = (font: PDFFont, text: string) => {
    const characters = new Set(font.getCharacterSet());
    return Array.from(text).every((c) => characters.has(c.codePointAt(0)!));
  };
  const fonts = [await pdf.embedFont(StandardFonts.Helvetica)];
  const typed = waivers.flatMap(({ activity, name, signature, guardian }) => [activity, name, signature, guardian ?? ""]);
  if (!covers(fonts[0], typed.join("").normalize("NFC"))) fonts.push(await pdf.embedFont(await asset("PottaOne-Regular.ttf")));

  for (const { activity, date, name, signature, guardian, signedAt } of waivers) {
    const page = pdf.addPage([form.width, form.height]);
    page.drawPage(form);
    const [month, day] = longDate(date).split(/[ ,]+/);
    const signedTime = signedAt.toLocaleString("en-US", { dateStyle: "medium", timeStyle: "long", timeZone: "America/Indiana/Indianapolis" }).replace(/\s/g, " ");
    const values = {
      activity, date: longDate(date), sponsor: SPONSOR,
      day, month, year: date.slice(2, 4),
      signature: `/s/ ${signature}`, name,
      ...(guardian && { guardianSignature: `/s/ ${guardian}`, guardianName: guardian }),
      stamp: `Signed electronically on the Purdue JSA Run Club site, ${signedTime}`,
    };
    for (const [blank, value] of Object.entries(values)) {
      const { x, y, width } = BLANKS[blank as keyof typeof BLANKS];
      const text = value.normalize("NFC");
      const font = fonts.find((font) => covers(font, text)) ?? fonts.at(-1)!;
      const known = covers(font, text) ? text : Array.from(text).map((c) => (covers(font, c) ? c : "?")).join("");
      page.drawText(known, { x, y, font, size: Math.min(10, width / font.widthOfTextAtSize(known, 1)) });
    }
  }
  return pdf.save();
}
