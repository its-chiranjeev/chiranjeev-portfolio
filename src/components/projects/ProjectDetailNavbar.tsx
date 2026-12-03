"use client";

import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { CRMonogramSvg } from "@/components/brand/CRLogo";
import { ArrowLeft, ArrowUpRight, ChevronRight } from "lucide-react";
import Link from "next/link";

interface ProjectDetailNavbarProps {
  projectTitle: string;
}

export function ProjectDetailNavbar({ projectTitle }: ProjectDetailNavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--line)]/60 bg-[var(--bg)]/85 backdrop-blur-xl">
      <div className="max-w-6xl min-[1280px]:max-w-[1280px] min-[1600px]:max-w-[1400px] min-[1920px]:max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Left: Back Pill + Breadcrumbs */}
        <div className="flex items-center gap-2.5 min-w-0">
          <Link
            href="/projects"
            className="group inline-flex items-center justify-center sm:justify-start gap-2 w-10 h-10 sm:w-auto sm:h-9 sm:px-3.5 rounded-full bg-[var(--surf)] border border-[var(--line)] hover:border-[var(--acc)] text-xs font-medium text-[var(--text)] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            title="Back to All Projects"
            aria-label="Back to All Projects"
          >
            <ArrowLeft className="w-4 h-4 sm:w-3.5 sm:h-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span className="hidden sm:inline">All Projects</span>
          </Link>

          <span className="text-[var(--line-strong)] hidden md:inline">
            <ChevronRight className="w-3.5 h-3.5" />
          </span>

          <Link
            href="/portfolio"
            className="items-center gap-2 group hidden md:flex shrink-0"
            title="Return to Portfolio"
            aria-label="Return to Portfolio"
          >
            <div className="rounded-[10px] overflow-hidden border border-[var(--line)] bg-[var(--surf)] flex items-center justify-center p-1.5 group-hover:border-[var(--acc)] transition-colors">
              <CRMonogramSvg size={18} />
            </div>
          </Link>

          <span className="text-[var(--line-strong)] hidden sm:inline">
            <ChevronRight className="w-3.5 h-3.5" />
          </span>

          <span className="text-sm font-semibold text-[var(--text)] truncate">
            {projectTitle}
          </span>
        </div>

        {/* Right: Pill Icon Actions, Theme Toggle & Resume */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="https://github.com/its-chiranjeev"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            title="GitHub"
            className="w-9 h-9 rounded-full bg-[var(--surf)] border border-[var(--line)] hover:border-[var(--acc)] text-[var(--text)] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            <GithubIcon className="w-4 h-4" />
          </a>

          <a
            href="https://linkedin.com/in/chiranjeev-rastogi"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            title="LinkedIn"
            className="w-9 h-9 rounded-full bg-[var(--surf)] border border-[var(--line)] hover:border-[var(--acc)] text-[var(--text)] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>

          <ThemeToggle className="w-9 h-9 rounded-full border border-[var(--line)] bg-[var(--surf)] text-[var(--text)] hover:border-[var(--acc)]" />

          <a
            href="/resume/Chiranjeev_Rastogi_Resume.pdf"
            download="Chiranjeev_Rastogi_Resume.pdf"
            className="group hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-[36px] rounded-full bg-[#3B82F6] hover:bg-[#2563EB] text-white text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
          >
            <span>Resume</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={2}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </header>
  );
}
