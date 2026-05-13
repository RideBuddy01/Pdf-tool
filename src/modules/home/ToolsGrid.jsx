import PageContainer from "@/components/layout/PageContainer";
import ToolCard from "./ToolCard";

export default function ToolsGrid({ tools = [] }) {
  return (
    <section className="pb-24 pt-2">
      <PageContainer>
        {tools.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            {tools.map((tool) => (
              <ToolCard key={tool.title} {...tool} />
            ))}
          </div>
        ) : (
          <div className="rounded-[24px] border border-[var(--border)] bg-white p-8 text-center shadow-[var(--shadow-sm)]">
            <h3 className="text-[20px] font-[700] text-[var(--heading)]">
              No tools found
            </h3>
            <p className="mt-2 text-[15px] text-[var(--subtext)]">
              This category does not have any live tools yet.
            </p>
          </div>
        )}
      </PageContainer>
    </section>
  );
}
