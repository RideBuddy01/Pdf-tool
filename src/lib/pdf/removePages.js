import { PDFDocument } from "pdf-lib";

function parsePageSelection(input, totalPages) {
  if (!input.trim()) {
    return [];
  }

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

  return Array.from(selectedPages).sort((a, b) => b - a);
}

export async function removePages(file, pageSelection) {
  const bytes = await file.arrayBuffer();
  const pdfDoc = await PDFDocument.load(bytes);
  const totalPages = pdfDoc.getPageCount();

  const pagesToRemove = parsePageSelection(pageSelection, totalPages);

  if (pagesToRemove.length === 0) {
    throw new Error("Please enter at least one valid page or page range.");
  }

  if (pagesToRemove.length >= totalPages) {
    throw new Error("You cannot remove all pages from the PDF.");
  }

  pagesToRemove.forEach((pageIndex) => {
    pdfDoc.removePage(pageIndex);
  });

  const updatedBytes = await pdfDoc.save();
  return updatedBytes;
}
