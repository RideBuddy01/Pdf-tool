"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";

import EmptyUploadState from "./EmptyUploadState";
import FilePreview from "./FilePreview";

async function isRealPDF(file) {
  try {
    const buffer = await file.slice(0, 4).arrayBuffer();
    const bytes = new Uint8Array(buffer);

    return (
      bytes[0] === 0x25 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x44 &&
      bytes[3] === 0x46
    );
  } catch {
    return false;
  }
}

function isValidImageFile(file) {
  const validMimeTypes = ["image/jpeg", "image/png"];
  const validExtensions = [".jpg", ".jpeg", ".png"];

  const hasValidMimeType = validMimeTypes.includes(file.type);
  const hasValidExtension = validExtensions.some((ext) =>
    file.name.toLowerCase().endsWith(ext)
  );

  return hasValidMimeType && hasValidExtension;
}

export default function UploadZone({
  files,
  setFiles,
  multiple = true,
  title = "Drag & Drop Files",
  subtitle = "Upload your files directly from your device.",
  uploadedTitle = "Uploaded Files",
  uploadedSubtitle = "Review your uploaded files below.",
  addMoreButtonText = "Add more files",
  showReorderControls = false,
  fileType = "pdf",
}) {
  const [errorMessage, setErrorMessage] = useState("");

  const onDrop = useCallback(
    async (acceptedFiles) => {
      setErrorMessage("");

      const validFiles = [];
      const invalidFiles = [];

      for (const file of acceptedFiles) {
        if (fileType === "pdf") {
          const hasValidExtension = file.name.toLowerCase().endsWith(".pdf");
          const hasValidMimeType = file.type === "application/pdf";
          const hasValidSignature = await isRealPDF(file);

          if (hasValidExtension && hasValidMimeType && hasValidSignature) {
            validFiles.push(file);
          } else {
            invalidFiles.push(file.name);
          }
        }

        if (fileType === "image") {
          if (isValidImageFile(file)) {
            validFiles.push(file);
          } else {
            invalidFiles.push(file.name);
          }
        }
      }

      if (invalidFiles.length > 0) {
        setErrorMessage(
          `These files are not valid ${
            fileType === "pdf" ? "PDF" : "image"
          } files: ${invalidFiles.join(", ")}`
        );
      }

      if (validFiles.length > 0) {
        if (multiple) {
          setFiles((prev) => [...prev, ...validFiles]);
        } else {
          setFiles(validFiles.slice(0, 1));
        }
      }
    },
    [multiple, setFiles, fileType]
  );

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    multiple,
    noClick: files.length > 0,
    accept:
      fileType === "pdf"
        ? {
            "application/pdf": [".pdf"],
          }
        : {
            "image/jpeg": [".jpg", ".jpeg"],
            "image/png": [".png"],
          },
  });

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const moveFileUp = (index) => {
    if (index === 0) return;

    setFiles((prev) => {
      const updated = [...prev];
      [updated[index - 1], updated[index]] = [
        updated[index],
        updated[index - 1],
      ];
      return updated;
    });
  };

  const moveFileDown = (index) => {
    setFiles((prev) => {
      if (index === prev.length - 1) return prev;

      const updated = [...prev];
      [updated[index], updated[index + 1]] = [
        updated[index + 1],
        updated[index],
      ];
      return updated;
    });
  };

  return (
    <div className="w-full">
      <div
        {...getRootProps()}
        className={`
          rounded-[28px]
          border-2
          border-dashed
          p-6
          transition-all
          duration-300
          ${
            isDragActive
              ? "border-[var(--primary)] bg-blue-50"
              : "border-[var(--border)] bg-white"
          }
        `}
      >
        <input {...getInputProps()} />

        {files.length === 0 ? (
          <EmptyUploadState title={title} subtitle={subtitle} />
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-[20px] font-[700] text-[var(--heading)]">
                  {uploadedTitle}
                </h3>
                <p className="mt-1 text-[14px] text-[var(--subtext)]">
                  {uploadedSubtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={open}
                className="
                  rounded-xl
                  border
                  border-[var(--border)]
                  bg-white
                  px-4
                  py-2.5
                  text-[14px]
                  font-[600]
                  text-[var(--heading)]
                  transition-all
                  hover:bg-[var(--background)]
                "
              >
                {addMoreButtonText}
              </button>
            </div>

            <div className="space-y-3">
              {files.map((file, index) => (
                <FilePreview
                  key={`${file.name}-${index}`}
                  file={file}
                  onRemove={() => removeFile(index)}
                  onMoveUp={() => moveFileUp(index)}
                  onMoveDown={() => moveFileDown(index)}
                  isFirst={index === 0}
                  isLast={index === files.length - 1}
                  showReorderControls={showReorderControls}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {errorMessage && (
        <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-600">
          {errorMessage}
        </div>
      )}
    </div>
  );
}
