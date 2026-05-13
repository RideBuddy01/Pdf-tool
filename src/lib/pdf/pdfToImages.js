import { pdfjs } from "react-pdf";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function canvasToBlob(canvas, type = "image/jpeg", quality = 0.95) {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), type, quality);
  });
}

export async function pdfToImages(file) {
  const fileBuffer = await file.arrayBuffer();
  const pdf = await pdfjs.getDocument({ data: fileBuffer }).promise;

  const results = [];

  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
    const page = await pdf.getPage(pageNumber);

    const viewport = page.getViewport({ scale: 2 });
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");

    canvas.width = viewport.width;
    canvas.height = viewport.height;

    await page.render({
      canvasContext: context,
      viewport,
    }).promise;

    const blob = await canvasToBlob(canvas, "image/jpeg", 0.95);

    if (!blob) {
      throw new Error(`Failed to generate image for page ${pageNumber}`);
    }

    results.push({
      pageNumber,
      blob,
    });
  }

  return results;
}
