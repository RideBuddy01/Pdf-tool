import { PDFDocument } from "pdf-lib";

function loadImageElement(file) {
  return new Promise((resolve, reject) => {
    const imageUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      resolve({ img, imageUrl });
    };

    img.onerror = () => {
      URL.revokeObjectURL(imageUrl);
      reject(new Error(`Failed to load image: ${file.name}`));
    };

    img.src = imageUrl;
  });
}

export async function imagesToPDF(files) {
  const pdfDoc = await PDFDocument.create();

  for (const file of files) {
    const bytes = await file.arrayBuffer();
    const { img, imageUrl } = await loadImageElement(file);

    let embeddedImage;

    if (file.type === "image/png") {
      embeddedImage = await pdfDoc.embedPng(bytes);
    } else {
      embeddedImage = await pdfDoc.embedJpg(bytes);
    }

    const page = pdfDoc.addPage([img.width, img.height]);

    page.drawImage(embeddedImage, {
      x: 0,
      y: 0,
      width: img.width,
      height: img.height,
    });

    URL.revokeObjectURL(imageUrl);
  }

  const pdfBytes = await pdfDoc.save();
  return pdfBytes;
}
