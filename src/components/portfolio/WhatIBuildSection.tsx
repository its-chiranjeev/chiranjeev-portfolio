import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Layers, Radio, Server, ShieldCheck } from "lucide-react";

interface CapabilityGroup {
  number: string;
  icon: typeof Server;
  title: string;
  summary: string;
  capabilities: string[];
}

const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    number: "01",
    icon: Server,
    title: "Backend Systems & APIs",
    summary:
      "Modular server architectures built with Node.js, NestJS, and TypeScript for production workflows.",
    capabilities: [
      "REST API design with DTO validation and OpenAPI (Swagger) documentation",
      "Stateless JWT authentication and role-based access control (RBAC)",
      "Razorpay payments, RazorpayX vendor payouts, and webhook verification",
      "Relational PostgreSQL schemas, TypeORM migrations, and PDF invoice pipelines",
    ],
  },
  {
    number: "02",
    icon: Layers,
    title: "Full-Stack Applications",
    summary:
      "End-to-end web applications pairing React and Next.js interfaces with reliable backend APIs.",
    capabilities: [
      "Responsive user interfaces, multi-role dashboards, and admin portals",
      "App Router server/client rendering and clean API integration",
      "Accessible form workflows, client-side validation, and theme systems",
      "Component-driven UI structured for maintainability",
    ],
  },
  {
    number: "03",
    icon: Radio,
    title: "Real-Time Applications",
    summary:
      "Event-driven communication channels for live status updates and multi-party coordination.",
    capabilities: [
      "WebSocket and Socket.IO full-duplex channels",
      "Real-time booking lifecycle updates and technician dispatch events",
      "In-app notifications and state synchronization across client roles",
    ],
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Tested & Hardened Services",
    summary:
      "Defensive engineering practices applied across API boundaries and local development environments.",
    capabilities: [
      "Automated unit and integration testing with Jest and Supertest",
      "Rate limiting (@nestjs/throttler), Helmet headers, CORS, and CSRF protection",
      "Reproducible local environments with Docker Compose and Git workflows",
    ],
  },
];

export function WhatIBuildSection() {
  return (
    <section
      id="what-i-build"
      className="py-20 sm:py-24 border-b border-[var(--border-subtle)]"
    >
      <Container size="wide">
        <div className="mb-10 sm:mb-12 max-w-3xl">
          <SectionHeading badge="What I Build" title="" className="mb-0" />
          <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.06] text-[var(--text-primary)]">
            Systems built for{" "}
            <em className="serif text-[var(--acc-text)] not-italic">
              reliability.
            </em>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] max-w-[60ch] leading-relaxed">
            Engineering capabilities grounded in shipped project work and
            production backend experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CAPABILITY_GROUPS.map((group) => {
            const Icon = group.icon;
            return (
              <Card
                key={group.title}
                className="p-6 sm:p-7 bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--acc)]/40 transition-colors rounded-2xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[var(--acc-muted)] border border-[var(--acc)]/20 text-[var(--acc-text)] flex items-center justify-center shrink-0">
                        <Icon
                          className="w-4 h-4"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium text-[var(--text-primary)] tracking-tight">
                          {group.title}
                        </h3>
                        <p className="text-sm text-[var(--text-secondary)] mt-1 leading-relaxed">
                          {group.summary}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-[var(--text-tertiary)] shrink-0">
                      {group.number}
                    </span>
                  </div>

                  <ul className="space-y-2.5 pt-4 border-t border-[var(--border-subtle)] text-sm text-[var(--text-secondary)]">
                    {group.capabilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 leading-relaxed"
                      >
                        <span className="text-[var(--acc-text)] font-mono text-xs mt-1 shrink-0">
                          &rsaquo;
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
