"use client";

import { useEffect, useState } from "react";
import ToolPageLayout from "@/components/tool/ToolPageLayout";
import UploadZone from "@/components/upload/UploadZone";
import PDFMetaCard from "@/components/tool/PDFMetaCard";
import { getPDFMetadata } from "@/lib/pdf/getPDFMetadata";
import { rotatePDF } from "@/lib/pdf/rotatePDF";

export default function RotatePDFPage() {
  const [files, setFiles] = useState([]);
  const [metadata, setMetadata] = useState(null);
  const [rotation, setRotation] = useState(90);
  const [mode, setMode] = useState("all");
  const [pageSelection, setPageSelection] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const selectedFile = files[0] || null;

  useEffect(() => {
    async function loadMetadata() {
      if (!selectedFile) {
        setMetadata(null);
        return;
      }

      try {
        const data = await getPDFMetadata(selectedFile);
        setMetadata(data);
      } catch (error) {
        console.error(error);
        setMetadata(null);
        setErrorMessage("Failed to read the uploaded PDF.");
      }
    }

    loadMetadata();
  }, [selectedFile]);

  const handleRotate = async () => {
    if (!selectedFile) {
      setErrorMessage("Please upload a valid PDF file.");
      return;
    }

    if (mode === "selected" && !pageSelection.trim()) {
      setErrorMessage("Please enter the pages you want to rotate.");
      return;
    }

    try {
      setLoading(true);
      setSuccessMessage("");
      setErrorMessage("");

      const rotatedBytes = await rotatePDF(
        selectedFile,
        rotation,
        mode,
        pageSelection
      );

      const blob = new Blob([rotatedBytes], {
        type: "application/pdf",
      });

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "rotated.pdf";
      link.click();

      URL.revokeObjectURL(url);

      setSuccessMessage(
        "Your rotated PDF has been generated and downloaded successfully."
      );
    } catch (error) {
      console.error(error);
      setErrorMessage(
        error.message || "Something went wrong while rotating the PDF."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolPageLayout
      title="Rotate PDF"
      description="Rotate all pages or selected pages in your PDF with fast browser-based processing."
    >
      <UploadZone
        files={files}
        setFiles={setFiles}
        multiple={false}
        title="Drag & Drop a PDF File"
        subtitle="Upload one PDF file and choose how you want to rotate it."
        uploadedTitle="Uploaded PDF"
        uploadedSubtitle="Your PDF is ready. Choose the rotation settings below."
        addMoreButtonText="Replace file"
        showReorderControls={false}
        fileType="pdf"
      />

      {selectedFile && <PDFMetaCard metadata={metadata} />}

      {selectedFile && (
        <div className="mt-6 rounded-[24px] border border-[var(--border)] bg-white p-5 shadow-[var(--shadow-sm)]">
          <div className="space-y-6">
            <div>
              <h3 className="text-[18px] font-[700] text-[var(--heading)]">
                Rotation Settings
              </h3>
              <p className="mt-1 text-[14px] text-[var(--subtext)]">
                Choose an angle and decide whether to rotate all pages or
                specific pages.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-[14px] font-[600] text-[var(--heading)]">
                  Rotation Angle
                </label>

                <select
                  value={rotation}
                  onChange={(e) => setRotation(Number(e.target.value))}
                  className="
                    w-full
                    rounded-2xl
                    border
                    border-[var(--border)]
                    bg-white
                    px-4
                    py-3.5
                    text-[15px]
                    text-[var(--heading)]
                    outline-none
                    transition-all
                    focus:border-[var(--primary)]
                  "
                >
                  <option value={90}>90° Clockwise</option>
                  <option value={180}>180°</option>
                  <option value={270}>270° Clockwise</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-[14px] font-[600] text-[var(--heading)]">
                  Apply Rotation To
                </label>

                <select
                  value={mode}
                  onChange={(e) => setMode(e.target.value)}
                  className="
                    w-full
                    rounded-2xl
                    border
                    border-[var(--border)]
                    bg-white
                    px-4
                    py-3.5
                    text-[15px]
                    text-[var(--heading)]
                    outline-none
                    transition-all
                    focus:border-[var(--primary)]
                  "
                >
                  <option value="all">All Pages</option>
                  <option value="selected">Selected Pages</option>
                </select>
              </div>
            </div>

            {mode === "selected" && (
              <div>
                <label
                  htmlFor="pageSelection"
                  className="mb-2 block text-[14px] font-[600] text-[var(--heading)]"
                >
                  Enter pages or ranges
                </label>

                <input
                  id="pageSelection"
                  type="text"
                  value={pageSelection}
                  onChange={(e) => setPageSelection(e.target.value)}
                  placeholder="Example: 1-3, 5, 8-10"
                  className="
                    w-full
                    rounded-2xl
                    border
                    border-[var(--border)]
                    bg-white
                    px-4
                    py-3.5
                    text-[15px]
                    text-[var(--heading)]
                    outline-none
                    transition-all
                    focus:border-[var(--primary)]
                  "
                />

                <p className="mt-2 text-[13px] text-[var(--subtext)]">
                  You can enter single pages, ranges, or both.
                </p>
              </div>
            )}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[14px] text-[var(--subtext)]">
                The rotated PDF will be downloaded instantly after processing.
              </p>

              <button
                onClick={handleRotate}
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
                {loading ? "Rotating..." : "Rotate PDF"}
              </button>
            </div>

            {successMessage && (
              <div className="rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-[14px] text-green-700">
                {successMessage}
              </div>
            )}

            {errorMessage && (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-600">
                {errorMessage}
              </div>
            )}
          </div>
        </div>
      )}
    </ToolPageLayout>
  );
}
