import { Parser as Json2CsvParser } from "json2csv";
import PDFDocument from "pdfkit";

export function toCsv(records) {
  const fields = [
    "_id",
    "locationQuery",
    "resolvedName",
    "latitude",
    "longitude",
    "units",
    "dateRange.start",
    "dateRange.end",
    "createdAt",
    "updatedAt"
  ];
  const parser = new Json2CsvParser({ fields, defaultValue: "" });
  return parser.parse(records.map(r => r.toObject ? r.toObject() : r));
}

export function toPdfStream(records, res) {
  const doc = new PDFDocument({ margin: 36 });
  doc.pipe(res);
  doc.fontSize(16).text("Weather Records", { underline: true });
  doc.moveDown();
  records.forEach((r, idx) => {
    doc.fontSize(12).text(`#${idx + 1} ${r.resolvedName || r.locationQuery || ""}`);
    doc.text(`Coords: ${r.latitude ?? ""}, ${r.longitude ?? ""}`);
    doc.text(`Units: ${r.units} | Created: ${new Date(r.createdAt).toLocaleString()}`);
    doc.moveDown(0.5);
  });
  doc.end();
}
