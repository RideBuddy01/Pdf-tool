import { PDFDocument } from "pdf-lib";

export async function getPDFPageCount(file) {
  const bytes = await file.arrayBuffer();
  const pdfDoc = await PDFDocument.load(bytes);
  return pdfDoc.getPageCount();
}
