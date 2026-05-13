export default function PDFMetaCard({ metadata }) {
  if (!metadata) return null;

  return (
    <div className="mt-6 rounded-[24px] border border-[var(--border)] bg-white p-5 shadow-[var(--shadow-sm)]">
      <div className="mb-4">
        <h3 className="text-[18px] font-[700] text-[var(--heading)]">
          PDF Details
        </h3>
        <p className="mt-1 text-[14px] text-[var(--subtext)]">
          Basic information about the uploaded PDF.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-[var(--background)] p-4">
          <p className="text-[13px] font-[600] uppercase tracking-[0.06em] text-[var(--subtext)]">
            File Name
          </p>
          <p className="mt-2 truncate text-[15px] font-[600] text-[var(--heading)]">
            {metadata.name}
          </p>
        </div>

        <div className="rounded-2xl bg-[var(--background)] p-4">
          <p className="text-[13px] font-[600] uppercase tracking-[0.06em] text-[var(--subtext)]">
            File Size
          </p>
          <p className="mt-2 text-[15px] font-[600] text-[var(--heading)]">
            {metadata.sizeInMB} MB
          </p>
        </div>

        <div className="rounded-2xl bg-[var(--background)] p-4">
          <p className="text-[13px] font-[600] uppercase tracking-[0.06em] text-[var(--subtext)]">
            Total Pages
          </p>
          <p className="mt-2 text-[15px] font-[600] text-[var(--heading)]">
            {metadata.pageCount}
          </p>
        </div>
      </div>
    </div>
  );
}
