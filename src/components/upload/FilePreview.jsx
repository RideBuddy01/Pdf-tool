"use client";

import { useEffect, useState } from "react";
import {
  FiFileText,
  FiX,
  FiArrowUp,
  FiArrowDown,
  FiImage,
} from "react-icons/fi";

function isImageFile(file) {
  return file?.type?.startsWith("image/");
}

export default function FilePreview({
  file,
  onRemove,
  onMoveUp,
  onMoveDown,
  isFirst,
  isLast,
  showReorderControls = true,
}) {
  const [previewUrl, setPreviewUrl] = useState("");

  useEffect(() => {
    if (!isImageFile(file)) {
      setPreviewUrl("");
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [file]);

  return (
    <div
      className="
        flex
        items-center
        justify-between
        gap-4
        rounded-2xl
        border
        border-[var(--border)]
        bg-white
        p-4
        shadow-[var(--shadow-sm)]
      "
    >
      <div className="flex min-w-0 items-center gap-4">
        <div
          className="
            flex
            h-14
            w-14
            shrink-0
            items-center
            justify-center
            overflow-hidden
            rounded-xl
            bg-[var(--background)]
            text-[var(--primary)]
          "
        >
          {previewUrl ? (
            <img
              src={previewUrl}
              alt={file.name}
              className="h-full w-full object-cover"
            />
          ) : isImageFile(file) ? (
            <FiImage size={22} />
          ) : (
            <FiFileText size={22} />
          )}
        </div>

        <div className="min-w-0">
          <p className="truncate text-[16px] font-[600] text-[var(--heading)]">
            {file.name}
          </p>
          <p className="mt-1 text-[14px] text-[var(--subtext)]">
            {(file.size / 1024 / 1024).toFixed(2)} MB
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {showReorderControls && (
          <>
            <button
              onClick={onMoveUp}
              disabled={isFirst}
              className="
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-xl
                border
                border-[var(--border)]
                text-[var(--heading)]
                transition-all
                hover:bg-[var(--background)]
                disabled:cursor-not-allowed
                disabled:opacity-40
              "
              aria-label="Move file up"
            >
              <FiArrowUp size={16} />
            </button>

            <button
              onClick={onMoveDown}
              disabled={isLast}
              className="
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-xl
                border
                border-[var(--border)]
                text-[var(--heading)]
                transition-all
                hover:bg-[var(--background)]
                disabled:cursor-not-allowed
                disabled:opacity-40
              "
              aria-label="Move file down"
            >
              <FiArrowDown size={16} />
            </button>
          </>
        )}

        <button
          onClick={onRemove}
          className="
            flex
            h-9
            w-9
            items-center
            justify-center
            rounded-xl
            border
            border-[var(--border)]
            text-[var(--heading)]
            transition-all
            hover:bg-red-50
            hover:text-red-500
          "
          aria-label="Remove file"
        >
          <FiX size={16} />
        </button>
      </div>
    </div>
  );
}
