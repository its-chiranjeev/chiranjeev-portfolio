"use client";

import React, { useState } from "react";
import { Container } from "@/components/ui/Container";
import { FanCarousel } from "@/components/ui/FanCarousel";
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
      id="what-i-build"
      className="py-[64px] min-[901px]:py-[92px] border-b border-[var(--line)] overflow-hidden"
    >
      <Container size="reference">
        {/* Reference Eyebrow & Editorial Heading */}
        <div className="mb-6 min-[901px]:mb-8">
          <span className="block font-mono font-medium text-[12px] tracking-[0.14em] uppercase text-[var(--acc)]">
            What I Build
          </span>
          <h2 className="text-[clamp(30px,5vw,50px)] font-bold leading-[1.1] tracking-[-0.03em] mt-[10px] mb-0 text-[var(--text)]">
            Systems built for{" "}
            <em className="not-italic text-gradient-accent">reliability.</em>
          </h2>
        </div>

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
              className={`h-[365px] sm:h-[335px] flex flex-col rounded-[24px] bg-[var(--surf)] border p-5 sm:p-6 transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] ${
                isActive
                  ? "border-[var(--line-strong)] shadow-[0_18px_48px_rgba(0,0,0,0.22)] dark:shadow-[0_20px_54px_rgba(0,0,0,0.55)]"
                  : "border-[var(--line)] shadow-[0_10px_28px_rgba(0,0,0,0.08)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.38)]"
              }`}
            >
              <div className="flex items-center justify-between gap-3 mb-3.5">
                <span className="w-10 h-10 rounded-[12px] bg-[var(--surf-2)] border border-[var(--line)] grid place-items-center shrink-0">
                  <CapabilityIcon type={group.icon} />
                </span>
              </div>

              <h3 className="text-[19px] sm:text-[21px] font-bold text-[var(--text)] m-0 mb-1.5 leading-snug">
                {group.title}
              </h3>
              <p className="text-[13px] sm:text-[14px] text-[var(--sec)] leading-[1.5] m-0">
                {group.summary}
              </p>

              <ul className="list-disc pl-4 mt-3 text-[12px] sm:text-[13px] text-[var(--sec)] space-y-1.5">
                {group.capabilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        />
      </Container>
    </section>
  );
}
