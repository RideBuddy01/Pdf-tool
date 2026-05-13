"use client";

import { useMemo, useState } from "react";
import PageContainer from "@/components/layout/PageContainer";
import UploadZone from "@/components/upload/UploadZone";
import { compressPDF } from "@/lib/pdf/compressPDF";

export default function CompressPDFPage() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [compressedSize, setCompressedSize] = useState(null);

  const selectedFile = files[0] || null;

  const originalSize = useMemo(() => {
    if (!selectedFile) return null;
    return (selectedFile.size / 1024 / 1024).toFixed(2);
  }, [selectedFile]);

  const handleCompress = async () => {
    if (!selectedFile) {
      setErrorMessage("Please upload a valid PDF file.");
      return;
    }

    try {
      setLoading(true);
      setSuccessMessage("");
      setErrorMessage("");
      setCompressedSize(null);

      const compressedBytes = await compressPDF(selectedFile);

      const blob = new Blob([compressedBytes], {
        type: "application/pdf",
      });

      const compressedMb = (blob.size / 1024 / 1024).toFixed(2);
      setCompressedSize(compressedMb);

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "compressed.pdf";
      link.click();

      URL.revokeObjectURL(url);

      setSuccessMessage("Your PDF was processed and downloaded successfully.");
    } catch (error) {
      console.error(error);
      setErrorMessage("Something went wrong while compressing the PDF.");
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
              Compress PDF
            </h1>

            <p className="mt-4 text-[18px] leading-[1.7] text-[var(--subtext)]">
              Reduce PDF file size with fast browser-based processing.
            </p>
          </div>

          <UploadZone
            files={files}
            setFiles={setFiles}
            multiple={false}
            title="Drag & Drop a PDF File"
            subtitle="Upload one PDF file to process and reduce its size where possible."
            uploadedTitle="Uploaded PDF"
            uploadedSubtitle="Your PDF is ready. Compress it below."
            addMoreButtonText="Replace file"
            showReorderControls={false}
            fileType="pdf"
          />

          {selectedFile && (
            <div className="mt-6 rounded-[24px] border border-[var(--border)] bg-white p-5 shadow-[var(--shadow-sm)]">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-[18px] font-[700] text-[var(--heading)]">
                    Ready to Compress
                  </h3>

                  <p className="mt-1 text-[14px] text-[var(--subtext)]">
                    Original size: {originalSize} MB
                  </p>

                  {compressedSize && (
                    <p className="mt-1 text-[14px] text-[var(--subtext)]">
                      Processed size: {compressedSize} MB
                    </p>
                  )}
                </div>

                <button
                  onClick={handleCompress}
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
                  {loading ? "Compressing..." : "Compress PDF"}
                </button>
              </div>

              <p className="mt-4 text-[13px] text-[var(--subtext)]">
                Compression results depend on the original PDF structure. Some
                files may shrink more than others.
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
        </div>
      </PageContainer>
    </main>
  );
}
