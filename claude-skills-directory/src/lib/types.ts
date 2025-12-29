export interface Skill {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: SkillCategory;
  author: string;
  authorUrl?: string;
  githubUrl?: string;
  downloads: number;
  stars: number;
  tags: string[];
  features: string[];
  installation: string;
  createdAt: string;
  updatedAt: string;
  isOfficial: boolean;
  isFeatured: boolean;
}

export type SkillCategory =
  | "document"
  | "development"
  | "creative"
  | "data"
  | "productivity"
  | "enterprise"
  | "automation"
  | "integration";

export const categoryLabels: Record<SkillCategory, string> = {
  document: "Documents",
  development: "Development",
  creative: "Creative",
  data: "Data & Analytics",
  productivity: "Productivity",
  enterprise: "Enterprise",
  automation: "Automation",
  integration: "Integrations",
};

export const categoryColors: Record<SkillCategory, string> = {
  document: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  development: "bg-green-500/20 text-green-400 border-green-500/30",
  creative: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  data: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  productivity: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
  enterprise: "bg-red-500/20 text-red-400 border-red-500/30",
  automation: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  integration: "bg-pink-500/20 text-pink-400 border-pink-500/30",
};
