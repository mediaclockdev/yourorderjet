import { encode } from "uqr";

// A4 in points, with two columns and three rows of cards.
const page = { width: 595, height: 842 };
const card = { width: 260, height: 256 };
const margin = { x: (page.width - 2 * card.width) / 2, y: (page.height - 3 * card.height) / 2 };
const QR_SIZE = 180;
const CHAR_WIDTH = 0.6; // Courier: every character is 0.6 em wide

export const tableCode = (table: number) => `T-${String(table).padStart(2, "0")}`;

function centred(text: string, size: number, x: number, y: number) {
  const left = x + (card.width - text.length * size * CHAR_WIDTH) / 2;
  return `BT /F1 ${size.toFixed(2)} Tf ${left.toFixed(2)} ${y.toFixed(2)} Td (${text}) Tj ET`;
}

function drawCard(url: string, table: number, slot: number) {
  const x = margin.x + (slot % 2) * card.width;
  const y = page.height - margin.y - (Math.floor(slot / 2) + 1) * card.height;
  // The empty border of 4 modules is what scanners need around a code.
  const { data, size } = encode(`${url}/?table=${tableCode(table)}`, { ecc: "M", border: 4 });
  const unit = QR_SIZE / size;
  const left = x + (card.width - QR_SIZE) / 2;
  const top = y + card.height - 8;

  const squares: string[] = [];
  data.forEach((row, r) => {
    for (let c = 0; c < size; c++) {
      if (!row[c]) continue;
      const start = c;
      while (c + 1 < size && row[c + 1]) c++;
      squares.push(
        [left + start * unit, top - (r + 1) * unit, (c - start + 1) * unit, unit].map((n) => n.toFixed(3)).join(" ") + " re",
      );
    }
  });

  const host = url.replace("https://", "");
  return [
    `0.8 G 0.5 w ${x.toFixed(2)} ${y.toFixed(2)} ${card.width} ${card.height} re S`,
    `0 g ${squares.join("\n")} f`,
    centred(`Table ${tableCode(table)}`, 20, x, y + 42),
    centred(host, Math.min(10, (card.width - 24) / (host.length * CHAR_WIDTH)), x, y + 22),
  ].join("\n");
}

/** A printable PDF with one card per table. `url` must be plain ASCII without brackets, as useWebsite ensures. */
export function tableQrPdf(url: string, tables: number) {
  const pages = Array.from({ length: Math.ceil(tables / 6) }, (_, p) =>
    Array.from({ length: Math.min(6, tables - p * 6) }, (_, slot) => drawCard(url, p * 6 + slot + 1, slot)).join("\n"),
  );
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    `<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_, i) => `${4 + i * 2} 0 R`).join(" ")}] >>`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Courier-Bold >>",
    ...pages.flatMap((content, i) => [
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${page.width} ${page.height}] /Resources << /Font << /F1 3 0 R >> >> /Contents ${5 + i * 2} 0 R >>`,
      `<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
    ]),
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = objects.map((object, i) => {
    const offset = pdf.length;
    pdf += `${i + 1} 0 obj\n${object}\nendobj\n`;
    return `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.join("")}`;
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return new Blob([pdf], { type: "application/pdf" });
}
