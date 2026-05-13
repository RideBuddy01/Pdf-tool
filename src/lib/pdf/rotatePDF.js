import { PDFDocument, degrees } from "pdf-lib";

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

  return Array.from(selectedPages).sort((a, b) => a - b);
}

export async function rotatePDF(file, angle, mode = "all", pageSelection = "") {
  const bytes = await file.arrayBuffer();
  const pdfDoc = await PDFDocument.load(bytes);
  const pages = pdfDoc.getPages();

  let targetIndexes = [];

  if (mode === "all") {
    targetIndexes = pages.map((_, index) => index);
  } else {
    targetIndexes = parsePageSelection(pageSelection, pages.length);
    if (targetIndexes.length === 0) {
      throw new Error("Please enter at least one valid page or page range.");
    }
  }

  targetIndexes.forEach((pageIndex) => {
    const page = pages[pageIndex];
    const currentRotation = page.getRotation().angle || 0;
    page.setRotation(degrees((currentRotation + angle) % 360));
  });

  const rotatedBytes = await pdfDoc.save();
  return rotatedBytes;
}
