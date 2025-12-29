import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Claude Skills Directory | Discover Skills for Claude AI",
  description:
    "Browse and discover skills for Claude. Enhance your AI workflows with community-built and official skills that work across Claude.ai, Claude Code, and the Claude Agent SDK.",
  keywords: ["claude", "skills", "ai", "anthropic", "agent skills", "claude code"],
  openGraph: {
    title: "Claude Skills Directory",
    description: "Discover and share skills for Claude AI",
    type: "website",
    url: "https://claudeskills.co",
  },
  twitter: {
    card: "summary_large_image",
    title: "Claude Skills Directory",
    description: "Discover and share skills for Claude AI",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-black antialiased font-sans">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
