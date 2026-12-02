"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, ChevronDown, Send } from "lucide-react";

export const PURPOSE_OPTIONS = [
  "Job Opportunity",
  "Freelance Project",
  "Backend Development",
  "Technical Consultation",
  "General Inquiry",
  "Other",
] as const;

export type PurposeOption = (typeof PURPOSE_OPTIONS)[number];

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [purpose, setPurpose] = useState<PurposeOption>("Job Opportunity");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const MAX_MESSAGE_LENGTH = 3000;
  const MIN_MESSAGE_LENGTH = 20;

  const hasPrefetchedRef = useRef(false);

  const handlePrefetchThankYou = () => {
    if (hasPrefetchedRef.current) return;
    hasPrefetchedRef.current = true;
    router.prefetch("/thank-you");
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    const trimmedName = name.trim();
    if (!trimmedName) {
      newErrors.name = "Full name is required.";
    } else if (trimmedName.length < 2) {
      newErrors.name = "Full name must be at least 2 characters.";
    }

    const trimmedEmail = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail) {
      newErrors.email = "Email address is required.";
    } else if (!emailRegex.test(trimmedEmail)) {
      newErrors.email =
        "Please provide a valid email address (e.g., name@domain.com).";
    }

    const trimmedMessage = message.trim();
    if (!trimmedMessage) {
      newErrors.message = "Message is required.";
    } else if (trimmedMessage.length < MIN_MESSAGE_LENGTH) {
      newErrors.message = `Message must be at least ${MIN_MESSAGE_LENGTH} characters (currently ${trimmedMessage.length}).`;
    } else if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
      newErrors.message = `Message must not exceed ${MAX_MESSAGE_LENGTH} characters.`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (status === "submitting") return;

    setErrorMessage(null);

    if (!validateForm()) {
      setStatus("idle");
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();

    if (!accessKey) {
      setStatus("error");
      setErrorMessage(
        "Contact form submission service is temporarily unconfigured (missing access key). Please contact me directly via email."
      );
      return;
    }

    setStatus("submitting");

    if (botcheck) {
      setTimeout(() => {
        setStatus("success");
        router.push("/thank-you");
      }, 500);
      return;
    }

    const payload = {
      access_key: accessKey,
      name: name.trim(),
      email: email.trim(),
      replyto: email.trim(),
      subject: `[Portfolio Inquiry] ${purpose} — ${name.trim()}`,
      purpose,
      message: message.trim(),
      from_name: `${name.trim()} (Portfolio Contact Form)`,
      botcheck: false,
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => null);

      if (response.ok && data?.success) {
        setStatus("success");
        setName("");
        setEmail("");
        setPurpose("Job Opportunity");
        setMessage("");
        setErrors({});
        router.push("/thank-you");
      } else {
        setStatus("error");
        setErrorMessage(
          data?.message ||
            "Unable to deliver your message through Web3Forms. Please try again or reach out directly at chiranjeevrastogi@gmail.com."
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "A network error occurred while communicating with the submission service. Please check your internet connection or email directly."
      );
    }
  };

  return (
    <div className="w-full">
      {(status === "success" || (status === "error" && errorMessage)) && (
        <div role="status" aria-live="polite" className="mb-4">
          {status === "success" && (
            <div className="p-4 rounded-[12px] bg-[var(--soft)] border border-[var(--acc)]/40 text-[var(--text)] flex items-start gap-3">
              <CheckCircle2
                className="w-5 h-5 text-[var(--acc)] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-1 text-sm">
                <p className="font-semibold text-[var(--acc)]">
                  Message sent successfully!
                </p>
                <p className="text-xs text-[var(--sec)]">
                  Thank you for reaching out. I have received your inquiry and
                  will get back to you as soon as possible.
                </p>
              </div>
            </div>
          )}

          {status === "error" && errorMessage && (
            <div
              role="alert"
              className="p-4 rounded-[12px] bg-rose-500/10 border border-rose-500/30 text-[var(--text)] flex items-start gap-3"
            >
              <AlertCircle
                className="w-5 h-5 text-rose-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-1 text-sm">
                <p className="font-semibold text-rose-400">Submission Notice</p>
                <p className="text-xs text-[var(--sec)] leading-relaxed">
                  {errorMessage}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="mb-5">
        <h3 className="text-lg sm:text-xl font-bold tracking-[-0.02em] text-[var(--text)] m-0">
          Send a message
        </h3>
        <p className="text-xs sm:text-sm text-[var(--sec)] mt-1 m-0">
          Pick a topic and share a few details about your project or role.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        onFocusCapture={handlePrefetchThankYou}
        noValidate
        className="grid gap-4"
      >
        {/* Hidden Honeypot bot protection field */}
        <input
          type="checkbox"
          name="botcheck"
          id="botcheck"
          className="hidden"
          style={{ display: "none" }}
          checked={botcheck}
          onChange={(e) => setBotcheck(e.target.checked)}
          tabIndex={-1}
          autoComplete="off"
        />

        {/* Inquiry Purpose Dropdown */}
        <div>
          <label
            htmlFor="contact-purpose"
            className="block font-mono text-[11px] tracking-[0.12em] uppercase text-[var(--sec)] mb-1.5"
          >
            Topic
          </label>
          <div className="relative">
            <select
              id="contact-purpose"
              name="p"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value as PurposeOption)}
              disabled={status === "submitting"}
              className="w-full appearance-none text-[14.5px] pl-3.5 pr-10 py-2.5 rounded-[12px] border border-[var(--line)] bg-[var(--bg)] text-[var(--text)] focus:outline-none focus:border-[var(--acc)] focus:ring-2 focus:ring-[var(--acc)]/20 disabled:opacity-50 cursor-pointer transition-all"
            >
              {PURPOSE_OPTIONS.map((opt) => (
                <option
                  key={opt}
                  value={opt}
                  className="bg-[var(--surf)] text-[var(--text)]"
                >
                  {opt}
                </option>
              ))}
            </select>
            <ChevronDown
              className="w-4 h-4 text-[var(--sec)] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Row 1: Full name * + Email address * */}
        <div className="grid grid-cols-1 min-[521px]:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="contact-name"
              className="block font-mono text-[11px] tracking-[0.12em] uppercase text-[var(--sec)] mb-1.5"
            >
              Full name <span className="text-[var(--acc)]">*</span>
            </label>
            <input
              type="text"
              id="contact-name"
              name="n"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name)
                  setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder="Alex Johnson"
              disabled={status === "submitting"}
              required
              aria-required="true"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              className={`w-full text-[14.5px] px-3.5 py-2.5 rounded-[12px] border bg-[var(--bg)] text-[var(--text)] placeholder-[var(--sec)]/60 focus:outline-none focus:border-[var(--acc)] focus:ring-2 focus:ring-[var(--acc)]/20 disabled:opacity-50 transition-all ${
                errors.name ? "border-rose-500/80" : "border-[var(--line)]"
              }`}
            />
            {errors.name && (
              <p
                id="contact-name-error"
                role="alert"
                className="text-xs font-mono text-rose-400 mt-1"
              >
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block font-mono text-[11px] tracking-[0.12em] uppercase text-[var(--sec)] mb-1.5"
            >
              Email address <span className="text-[var(--acc)]">*</span>
            </label>
            <input
              type="email"
              id="contact-email"
              name="e"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email)
                  setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              placeholder="alex@company.com"
              disabled={status === "submitting"}
              required
              aria-required="true"
              aria-invalid={!!errors.email}
              aria-describedby={
                errors.email ? "contact-email-error" : undefined
              }
              className={`w-full text-[14.5px] px-3.5 py-2.5 rounded-[12px] border bg-[var(--bg)] text-[var(--text)] placeholder-[var(--sec)]/60 focus:outline-none focus:border-[var(--acc)] focus:ring-2 focus:ring-[var(--acc)]/20 disabled:opacity-50 transition-all ${
                errors.email ? "border-rose-500/80" : "border-[var(--line)]"
              }`}
            />
            {errors.email && (
              <p
                id="contact-email-error"
                role="alert"
                className="text-xs font-mono text-rose-400 mt-1"
              >
                {errors.email}
              </p>
            )}
          </div>
        </div>

        {/* Row 2: Message textarea */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor="contact-message"
              className="block font-mono text-[11px] tracking-[0.12em] uppercase text-[var(--sec)]"
            >
              Message <span className="text-[var(--acc)]">*</span>
            </label>
            <span className="font-mono text-[10.5px] text-[var(--sec)]/80 tabular-nums">
              {message.length} / {MAX_MESSAGE_LENGTH}
            </span>
          </div>
          <textarea
            id="contact-message"
            name="m"
            rows={4}
            value={message}
            maxLength={MAX_MESSAGE_LENGTH}
            onChange={(e) => {
              setMessage(e.target.value);
              if (errors.message)
                setErrors((prev) => ({ ...prev, message: undefined }));
            }}
            placeholder="Tell me about the role, project scope, or timeline..."
            disabled={status === "submitting"}
            required
            aria-required="true"
            aria-invalid={!!errors.message}
            aria-describedby={
              errors.message ? "contact-message-error" : undefined
            }
            className={`w-full text-[14.5px] px-3.5 py-2.5 rounded-[12px] border bg-[var(--bg)] text-[var(--text)] placeholder-[var(--sec)]/60 focus:outline-none focus:border-[var(--acc)] focus:ring-2 focus:ring-[var(--acc)]/20 disabled:opacity-50 transition-all resize-y ${
              errors.message ? "border-rose-500/80" : "border-[var(--line)]"
            }`}
          />
          {errors.message && (
            <p
              id="contact-message-error"
              role="alert"
              className="text-xs font-mono text-rose-400 mt-1"
            >
              {errors.message}
            </p>
          )}
        </div>

        {/* Submit button */}
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex w-full items-center justify-center gap-2 px-[22px] py-3 rounded-full font-semibold text-[15px] bg-[var(--text)] text-[var(--bg)] border border-[var(--text)] cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--acc)] disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
        >
          <span>{status === "submitting" ? "Sending..." : "Send Message"}</span>
          <Send className="w-4 h-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
