import { PDFDocument } from "pdf-lib";

function parsePageSelection(input, totalPages) {
  const selectedPages = new Set();

  const parts = input
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);

  for (const part of parts) {
    if (part.includes("-")) {
      const [startStr, endStr] = part.split("-").map((item) => item.trim());
      const start = Number(startStr);
      const end = Number(endStr);

      if (
        Number.isNaN(start) ||
        Number.isNaN(end) ||
        start < 1 ||
        end < 1 ||
        start > end ||
        end > totalPages
      ) {
        throw new Error("Invalid page range.");
      }

      for (let i = start; i <= end; i++) {
        selectedPages.add(i - 1);
      }
    } else {
      const page = Number(part);

      if (Number.isNaN(page) || page < 1 || page > totalPages) {
        throw new Error("Invalid page number.");
      }

      selectedPages.add(page - 1);
    }
  }

  return Array.from(selectedPages).sort((a, b) => a - b);
}

export async function splitPDF(file, pageSelection) {
  const fileBytes = await file.arrayBuffer();
  const sourcePdf = await PDFDocument.load(fileBytes);
  const totalPages = sourcePdf.getPageCount();

  const selectedPageIndexes = parsePageSelection(pageSelection, totalPages);

  if (selectedPageIndexes.length === 0) {
    throw new Error("No valid pages selected.");
  }

  const newPdf = await PDFDocument.create();
  const copiedPages = await newPdf.copyPages(sourcePdf, selectedPageIndexes);

  copiedPages.forEach((page) => {
    newPdf.addPage(page);
  });

  const pdfBytes = await newPdf.save();
  return pdfBytes;
}
