"use client";

import { useMemo, useState } from "react";
import ToolPageLayout from "@/components/tool/ToolPageLayout";
import UploadZone from "@/components/upload/UploadZone";
import ImageMetaCard from "@/components/tool/ImageMetaCard";
import { imagesToPDF } from "@/lib/pdf/imagesToPDF";

export default function JPGToPDFPage() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const totalSize = useMemo(() => {
    const totalBytes = files.reduce((sum, file) => sum + file.size, 0);
    return (totalBytes / 1024 / 1024).toFixed(2);
  }, [files]);

  const handleConvert = async () => {
    if (files.length === 0) {
      setErrorMessage("Please upload at least one JPG or PNG image.");
      return;
    }

    try {
      setLoading(true);
      setSuccessMessage("");
      setErrorMessage("");

      const pdfBytes = await imagesToPDF(files);

      const blob = new Blob([pdfBytes], {
        type: "application/pdf",
      });

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "images-to-pdf.pdf";
      link.click();

      URL.revokeObjectURL(url);

      setSuccessMessage(
        "Your PDF has been generated and downloaded successfully."
      );
    } catch (error) {
      console.error(error);
      setErrorMessage("Something went wrong while converting images to PDF.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolPageLayout
      title="JPG to PDF"
      description="Convert JPG and PNG images into a single PDF with fast browser-based processing."
    >
      <UploadZone
        files={files}
        setFiles={setFiles}
        multiple={true}
        title="Drag & Drop Image Files"
        subtitle="Upload JPG or PNG images and arrange them in the order you want them converted."
        uploadedTitle="Uploaded Images"
        uploadedSubtitle="Arrange images in the order you want them added to the PDF."
        addMoreButtonText="Add more images"
        showReorderControls={true}
        fileType="image"
      />

      {files.length > 0 && (
        <ImageMetaCard totalFiles={files.length} totalSizeInMB={totalSize} />
      )}

      {files.length > 0 && (
        <div className="mt-6 rounded-[24px] border border-[var(--border)] bg-white p-5 shadow-[var(--shadow-sm)]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-[18px] font-[700] text-[var(--heading)]">
                Ready to Convert
              </h3>
              <p className="mt-1 text-[14px] text-[var(--subtext)]">
                {files.length} image{files.length > 1 ? "s" : ""} selected •{" "}
                {totalSize} MB total
              </p>
            </div>

            <button
              onClick={handleConvert}
              disabled={loading || files.length === 0}
              className="
                inline-flex
                items-center
                justify-center
                rounded-2xl
                bg-[var(--primary)]
                px-6
                py-3.5
                text-[16px]
                font-[700]
                text-white
                shadow-[var(--shadow-md)]
                transition-all
                duration-300
                hover:bg-[var(--primary-hover)]
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >
              {loading ? "Converting..." : "Convert to PDF"}
            </button>
          </div>

          <p className="mt-4 text-[13px] text-[var(--subtext)]">
            The final PDF will include all uploaded images in the selected
            order.
          </p>

          {successMessage && (
            <div className="mt-4 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-[14px] text-green-700">
              {successMessage}
            </div>
          )}

          {errorMessage && (
            <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-600">
              {errorMessage}
            </div>
          )}
        </div>
      )}
    </ToolPageLayout>
  );
}
