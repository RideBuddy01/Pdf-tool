export default function ImageMetaCard({ totalFiles, totalSizeInMB }) {
  return (
    <div className="mt-6 rounded-[24px] border border-[var(--border)] bg-white p-5 shadow-[var(--shadow-sm)]">
      <div className="mb-4">
        <h3 className="text-[18px] font-[700] text-[var(--heading)]">
          Image Details
        </h3>
        <p className="mt-1 text-[14px] text-[var(--subtext)]">
          Basic information about the uploaded images.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-[var(--background)] p-4">
          <p className="text-[13px] font-[600] uppercase tracking-[0.06em] text-[var(--subtext)]">
            Total Images
          </p>
          <p className="mt-2 text-[15px] font-[600] text-[var(--heading)]">
            {totalFiles}
          </p>
        </div>

        <div className="rounded-2xl bg-[var(--background)] p-4">
          <p className="text-[13px] font-[600] uppercase tracking-[0.06em] text-[var(--subtext)]">
            Total Size
          </p>
          <p className="mt-2 text-[15px] font-[600] text-[var(--heading)]">
            {totalSizeInMB} MB
          </p>
        </div>

        <div className="rounded-2xl bg-[var(--background)] p-4">
          <p className="text-[13px] font-[600] uppercase tracking-[0.06em] text-[var(--subtext)]">
            Output
          </p>
          <p className="mt-2 text-[15px] font-[600] text-[var(--heading)]">
            Single PDF File
          </p>
        </div>
      </div>
    </div>
  );
}
s;
