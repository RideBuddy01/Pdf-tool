"use client";

import { useEffect, useMemo, useState } from "react";
import UploadZone from "@/components/upload/UploadZone";
import ToolPageLayout from "@/components/tool/ToolPageLayout";
import { mergePDFs } from "@/lib/pdf/mergePDF";

export default function MergePDFPage() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const totalSize = useMemo(() => {
    const totalBytes = files.reduce((sum, file) => sum + file.size, 0);
    return (totalBytes / 1024 / 1024).toFixed(2);
  }, [files]);

  useEffect(() => {
    if (files.length > 0) {
      setSuccessMessage("");
      setErrorMessage("");
    }
  }, [files]);

  const handleMerge = async () => {
    if (files.length < 2) {
      setErrorMessage("Please add at least 2 valid PDF files to merge.");
      return;
    }

    try {
      setLoading(true);
      setSuccessMessage("");
      setErrorMessage("");

      const mergedBytes = await mergePDFs(files);

      const blob = new Blob([mergedBytes], {
        type: "application/pdf",
      });

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "merged.pdf";
      link.click();

      URL.revokeObjectURL(url);

      setSuccessMessage(
        "Your merged PDF has been generated and downloaded successfully."
      );
    } catch (error) {
      console.error("Merge failed:", error);
      setErrorMessage(
        "Something went wrong while merging the PDF files. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolPageLayout
      title="Merge PDF Files"
      description="Combine PDFs in the order you want with fast browser-based processing."
    >
      <UploadZone
        files={files}
        setFiles={setFiles}
        multiple={true}
        title="Drag & Drop PDF Files"
        subtitle="Upload multiple PDF files and arrange them in the order you want them merged."
        uploadedTitle="Uploaded Files"
        uploadedSubtitle="Arrange files in the order you want them merged."
        addMoreButtonText="Add more files"
        showReorderControls={true}
        fileType="pdf"
      />

      {files.length > 0 && (
        <div className="mt-6 rounded-[24px] border border-[var(--border)] bg-white p-5 shadow-[var(--shadow-sm)]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-[18px] font-[700] text-[var(--heading)]">
                Ready to Merge
              </h3>
              <p className="mt-1 text-[14px] text-[var(--subtext)]">
                {files.length} file{files.length > 1 ? "s" : ""} selected •{" "}
                {totalSize} MB total
              </p>
            </div>

            <button
              onClick={handleMerge}
              disabled={loading || files.length < 2}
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
              {loading ? "Merging PDFs..." : "Merge PDF Files"}
            </button>
          </div>

          {files.length < 2 && !errorMessage && (
            <p className="mt-3 text-[13px] text-[var(--subtext)]">
              Add at least 2 valid PDF files to merge.
            </p>
          )}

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
