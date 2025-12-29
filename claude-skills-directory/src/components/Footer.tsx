import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-black">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-amber-600">
                <svg
                  className="h-5 w-5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <span className="text-xl font-bold text-white">Claude Skills</span>
            </Link>
            <p className="mt-4 max-w-md text-sm text-zinc-400">
              Discover and share skills for Claude. Enhance your AI workflows
              with community-built and official skills that work across
              Claude.ai, Claude Code, and the Claude Agent SDK.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="https://docs.anthropic.com/en/docs/build-with-claude/skills"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-zinc-400 hover:text-white"
                >
                  Documentation
                </Link>
              </li>
              <li>
                <Link
                  href="https://github.com/anthropics/skills"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-zinc-400 hover:text-white"
                >
                  GitHub Repository
                </Link>
              </li>
              <li>
                <Link
                  href="https://www.anthropic.com/news/skills"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-zinc-400 hover:text-white"
                >
                  Announcement Blog
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Community</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="https://discord.gg/anthropic"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-zinc-400 hover:text-white"
                >
                  Discord
                </Link>
              </li>
              <li>
                <Link
                  href="https://twitter.com/AnthropicAI"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-zinc-400 hover:text-white"
                >
                  Twitter
                </Link>
              </li>
              <li>
                <Link
                  href="https://github.com/anthropics/skills/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-zinc-400 hover:text-white"
                >
                  Report Issues
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between border-t border-zinc-800 pt-8 md:flex-row">
          <p className="text-sm text-zinc-500">
            &copy; {new Date().getFullYear()} claudeskills.co. Not affiliated with Anthropic.
          </p>
          <p className="mt-4 text-sm text-zinc-500 md:mt-0">
            Made with Claude
          </p>
        </div>
      </div>
    </footer>
  );
}
