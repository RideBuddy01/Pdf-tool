import { PDFDocument } from "pdf-lib";

export async function compressPDF(file) {
  const bytes = await file.arrayBuffer();

  const pdfDoc = await PDFDocument.load(bytes);

  const compressedBytes = await pdfDoc.save({
    useObjectStreams: true,
    addDefaultPage: false,
    objectsPerTick: 50,
    updateFieldAppearances: false,
  });

  return compressedBytes;
}
