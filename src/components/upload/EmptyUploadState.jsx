import { FiUploadCloud } from "react-icons/fi";

export default function EmptyUploadState() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      {/* ICON */}
      <div
        className="
          w-24
          h-24
          rounded-full
          bg-[var(--surface)]
          flex
          items-center
          justify-center
          text-[var(--primary)]
        "
      >
        <FiUploadCloud size={42} />
      </div>

      {/* TITLE */}
      <h2 className="heading-md mt-8">Drag & Drop PDF Files</h2>

      {/* SUBTEXT */}
      <p className="text-sub mt-3 text-center max-w-md">
        Upload your PDF files directly from your device. Files are processed
        securely in your browser and never stored.
      </p>
    </div>
  );
}
