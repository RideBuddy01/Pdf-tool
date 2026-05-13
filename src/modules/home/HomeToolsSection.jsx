"use client";

import { useMemo, useState } from "react";
import CategoriesSection from "./CategoriesSection";
import ToolsGrid from "./ToolsGrid";
import { TOOLS } from "@/constants/tools";

export default function HomeToolsSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredTools = useMemo(() => {
    if (activeCategory === "All") return TOOLS;
    return TOOLS.filter((tool) => tool.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      <CategoriesSection
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />
      <ToolsGrid tools={filteredTools} />
    </>
  );
}
