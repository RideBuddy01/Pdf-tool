"use client";

import { useState } from "react";
import ToolPageLayout from "@/components/tool/ToolPageLayout";
import UploadZone from "@/components/upload/UploadZone";
import { removePages } from "@/lib/pdf/removePages";

export default function RemovePagesPage() {
  const [files, setFiles] = useState([]);
  const [pageSelection, setPageSelection] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const selectedFile = files[0] || null;

  const handleRemovePages = async () => {
    if (!selectedFile) {
      setErrorMessage("Please upload a valid PDF file.");
      return;
    }

    if (!pageSelection.trim()) {
      setErrorMessage("Please enter the pages you want to remove.");
      return;
    }

    try {
      setLoading(true);
      setSuccessMessage("");
      setErrorMessage("");

      const updatedBytes = await removePages(selectedFile, pageSelection);

      const blob = new Blob([updatedBytes], {
        type: "application/pdf",
      });

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "pages-removed.pdf";
      link.click();

      URL.revokeObjectURL(url);

      setSuccessMessage(
        "Selected pages were removed and the updated PDF was downloaded successfully."
      );
    } catch (error) {
      console.error(error);
      setErrorMessage(
        error.message || "Something went wrong while removing pages."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolPageLayout
      title="Remove PDF Pages"
      description="Delete selected pages from your PDF with fast browser-based processing."
    >
      <UploadZone
        files={files}
        setFiles={setFiles}
        multiple={false}
        title="Drag & Drop a PDF File"
        subtitle="Upload one PDF file and choose the pages you want to remove."
        uploadedTitle="Uploaded PDF"
        uploadedSubtitle="Your PDF is ready. Enter the pages you want to remove below."
        addMoreButtonText="Replace file"
        showReorderControls={false}
        fileType="pdf"
      />

      {selectedFile && (
        <div className="mt-6 rounded-[24px] border border-[var(--border)] bg-white p-5 shadow-[var(--shadow-sm)]">
          <div className="space-y-6">
            <div>
              <h3 className="text-[18px] font-[700] text-[var(--heading)]">
                Remove Page Settings
              </h3>
              <p className="mt-1 text-[14px] text-[var(--subtext)]">
                Enter the pages or ranges you want to remove from the PDF.
              </p>
            </div>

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
                placeholder="Example: 2, 4-6, 9"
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

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[14px] text-[var(--subtext)]">
                The updated PDF will be downloaded instantly after processing.
              </p>

              <button
                onClick={handleRemovePages}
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
                {loading ? "Removing Pages..." : "Remove Pages"}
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
