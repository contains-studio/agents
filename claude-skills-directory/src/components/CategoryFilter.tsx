"use client";

import { SkillCategory, categoryLabels } from "@/lib/types";

interface CategoryFilterProps {
  selected: SkillCategory | "all";
  onChange: (category: SkillCategory | "all") => void;
}

const categories: (SkillCategory | "all")[] = [
  "all",
  "document",
  "development",
  "creative",
  "data",
  "productivity",
  "enterprise",
  "automation",
  "integration",
];

export function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onChange(category)}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
            selected === category
              ? "bg-orange-500 text-white"
              : "bg-zinc-800/50 text-zinc-400 hover:bg-zinc-700/50 hover:text-white"
          }`}
        >
          {category === "all" ? "All Skills" : categoryLabels[category]}
        </button>
      ))}
    </div>
  );
}
