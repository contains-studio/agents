"use client";

import Link from "next/link";
import { Skill, categoryLabels, categoryColors } from "@/lib/types";

interface SkillCardProps {
  skill: Skill;
}

function formatNumber(num: number): string {
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  }
  return num.toString();
}

export function SkillCard({ skill }: SkillCardProps) {
  return (
    <Link
      href={`/skill/${skill.slug}`}
      className="group relative flex flex-col rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-all hover:border-zinc-700 hover:bg-zinc-800/50"
    >
      {skill.isOfficial && (
        <div className="absolute -top-2 -right-2">
          <div className="flex h-6 items-center rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-2 text-xs font-medium text-white">
            Official
          </div>
        </div>
      )}

      <div className="mb-4 flex items-start justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-zinc-800 text-2xl">
          {skill.category === "document" && "📄"}
          {skill.category === "development" && "💻"}
          {skill.category === "creative" && "🎨"}
          {skill.category === "data" && "📊"}
          {skill.category === "productivity" && "⚡"}
          {skill.category === "enterprise" && "🏢"}
          {skill.category === "automation" && "🤖"}
          {skill.category === "integration" && "🔗"}
        </div>
        <span
          className={`rounded-full border px-2.5 py-1 text-xs font-medium ${
            categoryColors[skill.category]
          }`}
        >
          {categoryLabels[skill.category]}
        </span>
      </div>

      <h3 className="mb-2 text-lg font-semibold text-white group-hover:text-orange-400 transition-colors">
        {skill.name}
      </h3>

      <p className="mb-4 flex-1 text-sm text-zinc-400 line-clamp-2">
        {skill.description}
      </p>

      <div className="mb-4 flex flex-wrap gap-1.5">
        {skill.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-zinc-800 px-2 py-1 text-xs text-zinc-500"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-zinc-800 pt-4 text-sm text-zinc-500">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
            {formatNumber(skill.downloads)}
          </span>
          <span className="flex items-center gap-1">
            <svg
              className="h-4 w-4"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z" />
            </svg>
            {formatNumber(skill.stars)}
          </span>
        </div>
        <span className="text-xs">{skill.author}</span>
      </div>
    </Link>
  );
}
