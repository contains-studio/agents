import { notFound } from "next/navigation";
import Link from "next/link";
import { getSkillBySlug, skills } from "@/data/skills";
import { categoryLabels, categoryColors } from "@/lib/types";
import { Metadata } from "next";
import { CopyButton } from "@/components/CopyButton";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return skills.map((skill) => ({
    slug: skill.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const skill = getSkillBySlug(slug);

  if (!skill) {
    return {
      title: "Skill Not Found | Claude Skills Directory",
    };
  }

  return {
    title: `${skill.name} | Claude Skills Directory`,
    description: skill.description,
    openGraph: {
      title: skill.name,
      description: skill.description,
    },
  };
}

function formatNumber(num: number): string {
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  }
  return num.toString();
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function SkillPage({ params }: PageProps) {
  const { slug } = await params;
  const skill = getSkillBySlug(slug);

  if (!skill) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      {/* Breadcrumb */}
      <div className="border-b border-zinc-800 bg-zinc-900/30">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-zinc-400">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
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
                d="M9 5l7 7-7 7"
              />
            </svg>
            <Link href="/#skills" className="hover:text-white">
              Skills
            </Link>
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
                d="M9 5l7 7-7 7"
              />
            </svg>
            <span className="text-white">{skill.name}</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="border-b border-zinc-800 bg-gradient-to-b from-zinc-900/50 to-transparent">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex-1">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-zinc-800 text-3xl">
                  {skill.category === "document" && "📄"}
                  {skill.category === "development" && "💻"}
                  {skill.category === "creative" && "🎨"}
                  {skill.category === "data" && "📊"}
                  {skill.category === "productivity" && "⚡"}
                  {skill.category === "enterprise" && "🏢"}
                  {skill.category === "automation" && "🤖"}
                  {skill.category === "integration" && "🔗"}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-3xl font-bold text-white">
                      {skill.name}
                    </h1>
                    {skill.isOfficial && (
                      <span className="rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-2.5 py-0.5 text-xs font-medium text-white">
                        Official
                      </span>
                    )}
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                        categoryColors[skill.category]
                      }`}
                    >
                      {categoryLabels[skill.category]}
                    </span>
                    <span className="text-sm text-zinc-400">
                      by{" "}
                      {skill.authorUrl ? (
                        <a
                          href={skill.authorUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-orange-400 hover:underline"
                        >
                          {skill.author}
                        </a>
                      ) : (
                        skill.author
                      )}
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-4 max-w-2xl text-lg text-zinc-400">
                {skill.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg bg-zinc-800 px-3 py-1.5 text-sm text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4 lg:items-end">
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2 text-zinc-400">
                  <svg
                    className="h-5 w-5"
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
                  <span className="text-white font-medium">
                    {formatNumber(skill.downloads)}
                  </span>{" "}
                  downloads
                </div>
                <div className="flex items-center gap-2 text-zinc-400">
                  <svg
                    className="h-5 w-5 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z" />
                  </svg>
                  <span className="text-white font-medium">
                    {formatNumber(skill.stars)}
                  </span>{" "}
                  stars
                </div>
              </div>

              <div className="flex gap-3">
                {skill.githubUrl && (
                  <a
                    href={skill.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900/50 px-5 font-medium text-white transition-colors hover:border-zinc-600 hover:bg-zinc-800/50"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    View on GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Features */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h2 className="mb-4 text-xl font-semibold text-white">Features</h2>
              <ul className="space-y-3">
                {skill.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg
                      className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-zinc-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Installation */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h2 className="mb-4 text-xl font-semibold text-white">
                Installation
              </h2>
              <p className="mb-4 text-sm text-zinc-400">
                Install this skill using Claude Code or the Claude CLI:
              </p>
              <div className="relative">
                <pre className="overflow-x-auto rounded-lg bg-black p-4 text-sm text-green-400">
                  <code>{skill.installation}</code>
                </pre>
                <CopyButton text={skill.installation} />
              </div>
            </div>

            {/* How It Works */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h2 className="mb-4 text-xl font-semibold text-white">
                How It Works
              </h2>
              <div className="space-y-4 text-zinc-400">
                <p>
                  Skills are organized folders containing instructions, scripts, and
                  resources that Claude loads dynamically when relevant to your task.
                </p>
                <p>
                  When you ask Claude something that matches this skill&apos;s purpose,
                  Claude automatically loads the SKILL.md file and applies the
                  instructions to provide better responses.
                </p>
                <p>
                  This skill works across Claude.ai, Claude Code, and the Claude
                  Agent SDK, providing consistent behavior everywhere you use Claude.
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Info Card */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h3 className="mb-4 text-lg font-semibold text-white">
                Information
              </h3>
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="text-zinc-500">Author</dt>
                  <dd className="mt-1 text-white">
                    {skill.authorUrl ? (
                      <a
                        href={skill.authorUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-orange-400 hover:underline"
                      >
                        {skill.author}
                      </a>
                    ) : (
                      skill.author
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="text-zinc-500">Category</dt>
                  <dd className="mt-1 text-white">
                    {categoryLabels[skill.category]}
                  </dd>
                </div>
                <div>
                  <dt className="text-zinc-500">Created</dt>
                  <dd className="mt-1 text-white">
                    {formatDate(skill.createdAt)}
                  </dd>
                </div>
                <div>
                  <dt className="text-zinc-500">Last Updated</dt>
                  <dd className="mt-1 text-white">
                    {formatDate(skill.updatedAt)}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Related Skills */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h3 className="mb-4 text-lg font-semibold text-white">
                Related Skills
              </h3>
              <ul className="space-y-3">
                {skills
                  .filter(
                    (s) => s.category === skill.category && s.id !== skill.id
                  )
                  .slice(0, 3)
                  .map((relatedSkill) => (
                    <li key={relatedSkill.id}>
                      <Link
                        href={`/skill/${relatedSkill.slug}`}
                        className="group flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-zinc-800/50"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-800 text-lg">
                          {relatedSkill.category === "document" && "📄"}
                          {relatedSkill.category === "development" && "💻"}
                          {relatedSkill.category === "creative" && "🎨"}
                          {relatedSkill.category === "data" && "📊"}
                          {relatedSkill.category === "productivity" && "⚡"}
                          {relatedSkill.category === "enterprise" && "🏢"}
                          {relatedSkill.category === "automation" && "🤖"}
                          {relatedSkill.category === "integration" && "🔗"}
                        </div>
                        <div>
                          <span className="font-medium text-white group-hover:text-orange-400">
                            {relatedSkill.name}
                          </span>
                          <p className="text-xs text-zinc-500">
                            {formatNumber(relatedSkill.downloads)} downloads
                          </p>
                        </div>
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>

            {/* Resources */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h3 className="mb-4 text-lg font-semibold text-white">Resources</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://docs.anthropic.com/en/docs/build-with-claude/skills"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white"
                  >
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
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    Documentation
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/anthropics/skills"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white"
                  >
                    <svg
                      className="h-4 w-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    GitHub Repository
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/anthropics/skills/issues"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white"
                  >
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
                        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    Report an Issue
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Back to Directory */}
      <section className="border-t border-zinc-800">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Link
            href="/#skills"
            className="inline-flex items-center gap-2 text-zinc-400 transition-colors hover:text-white"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Skills Directory
          </Link>
        </div>
      </section>
    </main>
  );
}
