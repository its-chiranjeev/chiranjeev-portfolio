import { Container } from "@/components/ui/Container";
import { ContactForm } from "./ContactForm";
import { SiteConfig } from "@/types/site";

interface ContactSectionProps {
  site: SiteConfig;
}

export function ContactSection({ site }: ContactSectionProps) {
  const verifiedPhone = site.phone?.trim();
  const rawTel = verifiedPhone ? verifiedPhone.replace(/\s+/g, "") : "";

  const socialLinks = [
    {
      name: "GitHub",
      href: site.socials.github,
      external: true,
      icon: (
        <>
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </>
      ),
    },
    {
      name: "LinkedIn",
      href: site.socials.linkedin,
      external: true,
      icon: (
        <>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </>
      ),
    },
    {
      name: "X",
      href: site.socials.x,
      external: true,
      icon: (
        <>
          <path d="M4 4l11.7 16H20L8.3 4z" />
          <path d="M4 20l6.8-6.8M13.2 10.8 20 4" />
        </>
      ),
    },
    {
      name: "Instagram",
      href:
        site.socials.instagram || "https://www.instagram.com/its.chiranjeev/",
      external: true,
      icon: (
        <>
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <path d="M16 11.4A4 4 0 1 1 12.6 8 4 4 0 0 1 16 11.4z" />
          <path d="M17.5 6.5h.01" />
        </>
      ),
    },
    {
      name: "LeetCode",
      href:
        site.socials.leetcode || "https://leetcode.com/u/its_chiranjeev11/",
      external: true,
      icon: <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />,
    },
    {
      name: "Email",
      href: site.socials.email || `mailto:${site.email}`,
      external: false,
      icon: (
        <>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-10 5L2 7" />
        </>
      ),
    },
  ];

  return (
    <section
      id="contact"
      className="py-[64px] min-[901px]:py-[92px] border-b border-[var(--line)] bg-[var(--bg)]"
    >
      <Container size="reference">
        {/* Reference Eyebrow, Heading & Lead */}
        <div>
          <span className="block font-mono font-medium text-[12px] tracking-[0.14em] uppercase text-[var(--acc)]">
            Contact
          </span>
          <h2 className="text-[clamp(30px,5vw,50px)] font-bold leading-[1.1] tracking-[-0.03em] mt-[10px] mb-[14px] text-[var(--text)]">
            Let&rsquo;s build{" "}
            <em className="not-italic text-[var(--acc)]">together.</em>
          </h2>
          <p className="text-[var(--sec)] max-w-[640px] mb-[40px] mt-0 leading-[1.6]">
            Have an engineering role, a technical consultation or a backend
            collaboration in mind? Reach out by email, phone or the form. I
            usually respond within 1–2 business days.
          </p>
        </div>

        {/* Reference 2-Column .contact Split */}
        <div className="grid grid-cols-1 min-[901px]:grid-cols-[1fr_1.1fr] gap-5 items-start">
          {/* Left Card */}
          <div className="rounded-[22px] bg-[var(--surf)] border border-[var(--line)] p-[26px]">
            <small className="block font-mono font-medium text-[12px] tracking-[0.14em] uppercase text-[var(--acc)]">
              Email
            </small>
            <a
              href={`mailto:${site.email}`}
              className="block text-[clamp(19px,2.8vw,26px)] font-bold tracking-[-0.02em] text-[var(--text)] hover:text-[var(--acc)] transition-colors break-all mt-[6px] mb-[2px]"
            >
              {site.email}
            </a>

            {verifiedPhone && (
              <>
                <small className="block font-mono font-medium text-[12px] tracking-[0.14em] uppercase text-[var(--acc)] mt-[22px]">
                  Phone
                </small>
                <a
                  href={`tel:${rawTel}`}
                  className="block text-[clamp(19px,2.8vw,26px)] font-bold tracking-[-0.02em] text-[var(--text)] hover:text-[var(--acc)] transition-colors break-all mt-[6px] mb-[2px]"
                >
                  {verifiedPhone}
                </a>
              </>
            )}

            {/* Six Reference Social Icons */}
            <div className="flex flex-wrap gap-[10px] mt-[22px]">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  aria-label={item.name}
                  title={item.name}
                  className="w-10 h-10 rounded-full border border-[var(--line)] bg-[var(--surf)] text-[var(--text)] hover:-translate-y-0.5 hover:border-[var(--acc)] inline-flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                >
                  <svg
                    className="w-[18px] h-[18px] fill-none stroke-current stroke-[2]"
                    viewBox="0 0 24 24"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Right Card: Preserved Web3Forms ContactForm */}
          <div className="rounded-[22px] bg-[var(--surf)] border border-[var(--line)] p-[26px]">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
