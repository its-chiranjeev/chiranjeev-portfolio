"use client";

import React, { useState } from "react";
import { Container } from "@/components/ui/Container";
import { FanCarousel } from "@/components/ui/FanCarousel";
import { TechLogo } from "@/components/ui/TechLogo";
import {
  Database,
  Layers,
  Radio,
  Server,
  ShieldCheck,
} from "lucide-react";

interface CapabilityGroup {
  id: string;
  indexLabel: string;
  title: string;
  summary: string;
  capabilities: string[];
  techs: string[];
  icon: "server" | "layers" | "radio" | "shield" | "database";
}

const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    id: "backend-systems",
    indexLabel: "01",
    title: "Backend Systems & APIs",
    summary: "Modular server architectures with Node.js, NestJS and TypeScript.",
    capabilities: [
      "REST design, DTO validation, Swagger",
      "JWT and RBAC",
      "Razorpay, RazorpayX, webhooks",
      "PostgreSQL, TypeORM migrations",
    ],
    techs: ["NestJS", "TypeScript", "PostgreSQL", "Razorpay"],
    icon: "server",
  },
  {
    id: "full-stack",
    indexLabel: "02",
    title: "Full-Stack Applications",
    summary: "React and Next.js interfaces on top of dependable APIs.",
    capabilities: [
      "Multi-role dashboards, admin portals",
      "App Router rendering",
      "Accessible form workflows",
      "Component-driven UI",
    ],
    techs: ["Next.js", "React", "Tailwind CSS"],
    icon: "layers",
  },
  {
    id: "real-time",
    indexLabel: "03",
    title: "Real-Time Applications",
    summary: "Event-driven channels for live status and coordination.",
    capabilities: [
      "WebSocket / Socket.IO",
      "Booking and dispatch updates",
      "In-app notifications",
    ],
    techs: ["Socket.IO", "Node.js"],
    icon: "radio",
  },
  {
    id: "tested-hardened",
    indexLabel: "04",
    title: "Tested & Hardened Services",
    summary: "Defensive practices at every API boundary.",
    capabilities: [
      "Jest and Supertest",
      "Throttling, Helmet, CORS, CSRF",
      "Docker Compose, Git workflows",
    ],
    techs: ["Jest", "Supertest", "Docker"],
    icon: "shield",
  },
  {
    id: "database-cloud",
    indexLabel: "05",
    title: "Database & Cloud Systems",
    summary: "Relational data modeling, caching and cloud storage integration.",
    capabilities: [
      "PostgreSQL, MySQL, MongoDB, Prisma",
      "Redis caching and TypeORM",
      "AWS S3 presigned URLs, Nginx, Linux",
    ],
    techs: ["PostgreSQL", "Redis", "AWS", "Nginx"],
    icon: "database",
  },
];

function CapabilityIcon({ type }: { type: CapabilityGroup["icon"] }) {
  switch (type) {
    case "server":
      return (
        <Server
          className="w-5 h-5 text-[var(--acc)]"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      );
    case "layers":
      return (
        <Layers
          className="w-5 h-5 text-[var(--acc-blue)]"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      );
    case "radio":
      return (
        <Radio
          className="w-5 h-5 text-[var(--acc2)]"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      );
    case "shield":
      return (
        <ShieldCheck
          className="w-5 h-5 text-[var(--acc)]"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      );
    case "database":
      return (
        <Database
          className="w-5 h-5 text-[var(--acc2)]"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      );
  }
}

export function WhatIBuildSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="services"
      className="py-[64px] min-[901px]:py-[92px] border-b border-[var(--line)] overflow-x-clip"
    >
      <Container size="reference">
        {/* Reference Eyebrow & Editorial Heading */}
        <div data-reveal="" data-reveal-dir="left" className="mb-6 min-[901px]:mb-8">
          <span className="block font-medium text-[12px] tracking-[0.14em] uppercase text-[var(--acc)]">
            Services
          </span>
          <h2 className="text-[clamp(30px,5vw,50px)] font-bold leading-[1.1] tracking-[-0.03em] mt-[10px] mb-0 text-[var(--text)]">
            Systems built for{" "}
            <em className="not-italic text-gradient-accent">reliability.</em>
          </h2>
        </div>
      </Container>

      <div data-reveal="" data-reveal-dir="right" style={{ "--reveal-delay": "90ms" } as React.CSSProperties} className="w-full">
        <FanCarousel
          items={CAPABILITY_GROUPS}
          getKey={(item) => item.id}
          activeIndex={activeIndex}
          onChangeIndex={setActiveIndex}
          autoplayMs={3500}
          ariaLabel="Engineering capabilities showcase"
          renderItem={(group, _idx, isActive) => (
            <div
              tabIndex={isActive ? 0 : -1}
              className={`relative h-[355px] sm:h-[360px] overflow-hidden flex flex-col justify-between rounded-[24px] bg-[var(--surf)] border p-5 sm:p-6 transition-[border-color,box-shadow] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] ${isActive
                ? "border-[var(--line-strong)] shadow-[0_26px_64px_rgba(17,19,24,0.14),0_2px_8px_rgba(17,19,24,0.06)] dark:shadow-[0_28px_72px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,255,255,0.08)]"
                : "border-[var(--line)] shadow-[0_14px_34px_rgba(17,19,24,0.08)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.48),inset_0_1px_0_rgba(255,255,255,0.03)]"
                }`}
            >
              {/* Subtle top studio sheen on active card */}
              {isActive && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[var(--acc)]/[0.06] to-transparent"
                />
              )}

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="w-10 h-10 rounded-[12px] bg-[var(--surf-2)] border border-[var(--line)] grid place-items-center shrink-0">
                    <CapabilityIcon type={group.icon} />
                  </span>
                  <span className="text-[11px] font-medium text-[var(--sec)] px-2.5 py-1 rounded-full bg-[var(--surf-2)]/80 border border-[var(--line)]">
                    {group.capabilities.length} capabilities
                  </span>
                </div>

                {isActive ? (
                  <h3 className="text-[18px] sm:text-[19px] font-bold tracking-[-0.015em] text-[var(--text)] m-0 mb-1.5 leading-snug">
                    {group.title}
                  </h3>
                ) : (
                  <p
                    aria-hidden="true"
                    className="text-[18px] sm:text-[19px] font-bold tracking-[-0.015em] text-[var(--text)] m-0 mb-1.5 leading-snug"
                  >
                    {group.title}
                  </p>
                )}
                <p className="text-[12.5px] sm:text-[13px] text-[var(--sec)] leading-[1.45] m-0">
                  {group.summary}
                </p>

                <ul className="mt-3 space-y-1.5 text-[12px] text-[var(--text)]/85 leading-[1.4]">
                  {group.capabilities.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-[6px] w-1 h-1 rounded-full bg-[var(--acc2)] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Tech Stack Strip */}
              <div className="relative z-10 pt-3 mt-3 border-t border-[var(--line)]/80 flex flex-wrap items-center gap-1.5">
                {group.techs.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[var(--surf-2)] border border-[var(--line)] text-[10.5px] font-medium text-[var(--sec)]"
                  >
                    <TechLogo
                      name={tech}
                      className="w-3 h-3 text-[var(--acc)] shrink-0"
                    />
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        />
      </div>
    </section>
  );
}
