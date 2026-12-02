import { Button } from "@/components/ui/Button";
import { LinkedinIcon } from "@/components/ui/icons";
import { ArrowLeft, Mail } from "lucide-react";

export function ProjectFooterCTA() {
  return (
    <section className="py-16 text-center">
      <div className="max-w-2xl mx-auto p-8 rounded-[22px] bg-[var(--surf)] border border-[var(--line)] relative overflow-hidden">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--acc-muted)] border border-[var(--acc)]/25 text-[var(--acc)] text-xs font-mono font-medium mb-4">
          <span className="w-2 h-2 rounded-full bg-[var(--acc2)] animate-pulse motion-reduce:animate-none" />
          Open for Backend Opportunities
        </div>

        <h3 className="text-2xl font-bold tracking-[-0.02em] text-[var(--text)] mb-3">
          Interested in Technical Architecture or{" "}
          <em className="not-italic text-gradient-accent">Collaboration?</em>
        </h3>

        <p className="text-sm text-[var(--sec)] leading-relaxed mb-6">
          I am actively looking for opportunities as a Node.js Backend Developer or Backend-focused Full-Stack Developer. Let&apos;s talk about distributed APIs, database optimization, or reliable system design.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button
            href="mailto:chiranjeevrastogi@gmail.com"
            variant="pill-primary"
            size="sm"
          >
            <Mail className="w-4 h-4" />
            <span>Contact via Email</span>
          </Button>

          <Button
            href="https://linkedin.com/in/chiranjeev-rastogi"
            target="_blank"
            rel="noopener noreferrer"
            variant="pill-secondary"
            size="sm"
          >
            <LinkedinIcon className="w-4 h-4" />
            <span>LinkedIn Message</span>
          </Button>

          <Button
            href="/projects"
            variant="pill-secondary"
            size="sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Projects</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
