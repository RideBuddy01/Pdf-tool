import PageContainer from "@/components/layout/PageContainer";

export default function ToolPageLayout({
  title,
  description,
  children,
  maxWidth = "max-w-[960px]",
}) {
  return (
    <main className="py-16">
      <PageContainer>
        <div className={`mx-auto ${maxWidth}`}>
          <div className="mb-10 text-center">
            <h1 className="text-[42px] font-[750] leading-[1.05] tracking-[-1.5px] text-[var(--heading)] sm:text-[52px]">
              {title}
            </h1>

            <p className="mt-4 text-[18px] leading-[1.7] text-[var(--subtext)]">
              {description}
            </p>
          </div>

          {children}
        </div>
      </PageContainer>
    </main>
  );
}
