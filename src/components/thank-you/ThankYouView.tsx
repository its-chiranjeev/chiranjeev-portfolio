"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, ArrowRight, ShieldCheck, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { CRLogo } from "@/components/brand/CRLogo";

const REDIRECT_SECONDS = 4;

export function ThankYouView() {
  const router = useRouter();
  const [secondsLeft, setSecondsLeft] = useState<number>(REDIRECT_SECONDS);
  const hasRedirected = useRef<boolean>(false);

  const handleReturn = useCallback(() => {
    if (hasRedirected.current) return;
    hasRedirected.current = true;
    router.replace("/portfolio");
  }, [router]);

  useEffect(() => {
    // Prefetch target route for instantaneous navigation
    router.prefetch("/portfolio");

    // Pure visual countdown interval (no side-effects in state updater)
    const intervalTimer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);

    // Dedicated timeout for automatic redirection outside React render phase
    const redirectTimer = setTimeout(() => {
      handleReturn();
    }, REDIRECT_SECONDS * 1000);

    return () => {
      clearInterval(intervalTimer);
      clearTimeout(redirectTimer);
    };
  }, [handleReturn, router]);

  // Percentage of time elapsed for the progress indicator
  const progressPercent = Math.max(
    0,
    Math.min(100, ((REDIRECT_SECONDS - secondsLeft) / REDIRECT_SECONDS) * 100)
  );

  return (
    <div className="min-h-screen w-full flex flex-col justify-between bg-[var(--bg-canvas)] text-[var(--text-primary)] relative px-4 py-6 transition-colors">
      {/* Top Navigation Strip */}
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between pb-6">
        <CRLogo variant="navbar" href="/portfolio" size={26} />
        <div className="flex items-center gap-2">
          <ThemeToggle />
        </div>
      </header>

      {/* Center Thank-You Card */}
      <main className="w-full max-w-xl mx-auto my-auto relative z-10">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10 relative overflow-hidden">
          {/* Status Header & Icon */}
          <div className="flex flex-col items-center text-center space-y-4">
            {/* Checkmark Indicator */}
            <div className="relative">
              <div
                className="w-16 h-16 rounded-full bg-[var(--acc-muted)] border border-[var(--acc)]/25 flex items-center justify-center text-[var(--acc-text)]"
              >
                <CheckCircle2
                  className="w-8 h-8 text-[var(--acc-text)]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Monospace Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-mono bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-[var(--acc-text)]">
              <ShieldCheck className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              <span>Inquiry confirmed</span>
            </div>

            {/* Primary Heading */}
            <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-[var(--text-primary)]">
              Thank you for reaching out
            </h1>

            {/* Description */}
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-md">
              Your message has been submitted. I&apos;ll review it and get back to you as soon as possible.
            </p>
          </div>

          {/* Direct Channel Details */}
          <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] space-y-3">
            <div className="p-3.5 rounded-xl bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] flex items-center justify-between gap-3 text-xs font-mono">
              <div className="flex items-center gap-2 text-[var(--text-secondary)] truncate">
                <Mail className="w-4 h-4 text-[var(--mute)] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <span className="truncate">Destination: chiranjeevrastogi@gmail.com</span>
              </div>
              <span className="text-[11px] text-[var(--acc-text)] font-medium shrink-0 bg-[var(--acc-muted)] px-2 py-0.5 rounded border border-[var(--acc)]/25">
                Delivered
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] flex items-center gap-2.5 text-xs font-mono text-[var(--text-secondary)]">
              <Clock className="w-4 h-4 text-[var(--mute)] shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>
                Response SLA: <strong className="text-[var(--text-primary)] font-medium">Within 24 hours</strong>
              </span>
            </div>
          </div>

          {/* Countdown & Progress Bar */}
          <div
            className="mt-6 pt-5 border-t border-[var(--border-subtle)] space-y-2.5"
            role="status"
            aria-live="polite"
            aria-atomic="true"
          >
            <div className="flex items-center justify-between text-xs font-mono text-[var(--text-tertiary)]">
              <span>Automatic redirect in progress</span>
              <span className="font-medium text-[var(--acc-text)] tabular-nums">
                {secondsLeft}s remaining
              </span>
            </div>

            {/* Progress bar indicator */}
            <div
              className="h-1.5 w-full bg-[var(--bg-surface-elevated)] rounded-full overflow-hidden border border-[var(--border-subtle)]"
              aria-hidden="true"
            >
              <div
                className="h-full bg-[var(--acc)] rounded-full transition-[width] duration-1000 ease-linear"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Action Button */}
          <div className="mt-6">
            <Button
              type="button"
              onClick={handleReturn}
              variant="primary"
              size="lg"
              className="w-full font-mono text-xs uppercase tracking-wider justify-center"
            >
              <span>Return to Portfolio Now</span>
              <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </main>

      {/* Bottom Footer Notice */}
      <footer className="w-full max-w-5xl mx-auto text-center pt-6 text-[11px] font-mono text-[var(--text-tertiary)]">
        <span>&copy; {new Date().getFullYear()} Chiranjeev Rastogi &bull; All rights reserved.</span>
      </footer>
    </div>
  );
}
