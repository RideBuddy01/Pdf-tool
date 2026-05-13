import { PDFDocument } from "pdf-lib";

export async function getPDFMetadata(file) {
  const bytes = await file.arrayBuffer();
  const pdfDoc = await PDFDocument.load(bytes);

  return {
    name: file.name,
    sizeInMB: (file.size / 1024 / 1024).toFixed(2),
    pageCount: pdfDoc.getPageCount(),
  };
}
