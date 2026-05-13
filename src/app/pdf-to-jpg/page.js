"use client";

import { useState } from "react";
import PageContainer from "@/components/layout/PageContainer";
import UploadZone from "@/components/upload/UploadZone";
import { pdfToImages } from "@/lib/pdf/pdfToImages";

export default function PDFToJPGPage() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const selectedFile = files[0] || null;

  const handleConvert = async () => {
    if (!selectedFile) {
      setErrorMessage("Please upload a valid PDF file.");
      return;
    }

    try {
      setLoading(true);
      setSuccessMessage("");
      setErrorMessage("");

      const images = await pdfToImages(selectedFile);

      for (const image of images) {
        const url = URL.createObjectURL(image.blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = `page-${image.pageNumber}.jpg`;
        link.click();

        URL.revokeObjectURL(url);
      }

      setSuccessMessage(
        `Successfully converted ${images.length} page${
          images.length > 1 ? "s" : ""
        } to JPG.`
      );
    } catch (error) {
      console.error(error);
      setErrorMessage("Something went wrong while converting the PDF to JPG.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="py-16">
      <PageContainer>
        <div className="mx-auto max-w-[960px]">
          <div className="mb-10 text-center">
            <h1 className="text-[42px] font-[750] leading-[1.05] tracking-[-1.5px] text-[var(--heading)] sm:text-[52px]">
              PDF to JPG
            </h1>

            <p className="mt-4 text-[18px] leading-[1.7] text-[var(--subtext)]">
              Convert PDF pages into high-quality JPG images with fast
              browser-based processing.
            </p>
          </div>

          <UploadZone
            files={files}
            setFiles={setFiles}
            multiple={false}
            title="Drag & Drop a PDF File"
            subtitle="Upload one PDF file to convert all its pages into JPG images."
            uploadedTitle="Uploaded PDF"
            uploadedSubtitle="Your PDF is ready. Convert it into JPG images below."
            addMoreButtonText="Replace file"
            showReorderControls={false}
            fileType="pdf"
          />

          {selectedFile && (
            <div className="mt-6 rounded-[24px] border border-[var(--border)] bg-white p-5 shadow-[var(--shadow-sm)]">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-[18px] font-[700] text-[var(--heading)]">
                    Ready to Convert
                  </h3>
                  <p className="mt-1 text-[14px] text-[var(--subtext)]">
                    Output will generate one JPG per PDF page.
                  </p>
                </div>

                <button
                  onClick={handleConvert}
                  disabled={loading || !selectedFile}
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
                  {loading ? "Converting..." : "Convert to JPG"}
                </button>
              </div>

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
        </div>
      </PageContainer>
    </main>
  );
}
