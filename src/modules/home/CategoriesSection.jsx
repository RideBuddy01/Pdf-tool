import PageContainer from "@/components/layout/PageContainer";

const categories = [
  "All",
  "Organize PDF",
  "Optimize PDF",
  "Convert PDF",
  "Edit PDF",
  "Security",
];

export default function CategoriesSection({
  activeCategory,
  setActiveCategory,
}) {
  return (
    <section className="pb-16">
      <PageContainer>
        <div className="flex justify-center">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {categories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`
                    h-11
                    px-5
                    rounded-full
                    border
                    shadow-sm
                    text-[15px]
                    font-[500]
                    transition-all
                    duration-300
                    ${
                      isActive
                        ? "bg-[var(--heading)] text-white border-[var(--heading)]"
                        : "bg-white text-[var(--text)] border-[var(--border)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
                    }
                  `}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
