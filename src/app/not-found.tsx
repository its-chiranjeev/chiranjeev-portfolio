import { Button } from "@/components/ui/Button";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { ArrowLeft, ArrowRight, Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex items-center justify-center p-6 bg-[var(--bg)] text-[var(--text)]">
      <CursorGlow />
      <main className="relative z-10 max-w-md w-full border border-[var(--line)] rounded-[22px] p-8 bg-[var(--surf)] shadow-2xl">
        <div className="flex items-center gap-3.5 mb-6">
          <div className="p-2.5 rounded-[12px] bg-[var(--acc-muted)] border border-[var(--acc)]/30 text-[var(--acc)] shrink-0">
            <Terminal className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-gradient-accent font-semibold block mb-0.5">
              HTTP 404 Error
            </span>
            <h1 className="text-2xl font-bold tracking-[-0.02em] text-[var(--text)]">
              Resource Not Found
            </h1>
          </div>
        </div>

        <p className="text-[var(--sec)] text-sm mb-7 leading-relaxed">
          The requested route, case study, or resource does not exist or has been relocated.
        </p>

        <div className="pt-5 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3">
          <Button href="/portfolio" variant="pill-primary" size="sm">
            <span>Explore Portfolio</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
          <Button href="/" variant="pill-secondary" size="sm">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Return to Welcome</span>
          </Button>
        </div>
      </main>
    </div>
  );
}
