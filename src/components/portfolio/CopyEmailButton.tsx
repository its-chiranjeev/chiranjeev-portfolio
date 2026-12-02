"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable; ignore silently
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Email copied to clipboard" : "Copy email address"}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11.5px] font-mono bg-[var(--surf)] border border-[var(--line)] text-[var(--sec)] hover:text-[var(--text)] hover:border-[var(--acc)] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-emerald-500" strokeWidth={2} />
          <span className="text-emerald-500">Copied</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5" strokeWidth={1.75} />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}
