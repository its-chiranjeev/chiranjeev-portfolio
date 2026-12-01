import { Container } from "@/components/ui/Container";

interface CapabilityGroup {
  title: string;
  summary: string;
  capabilities: string[];
}

const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    title: "Backend Systems & APIs",
    summary: "Modular server architectures with Node.js, NestJS, and TypeScript.",
    capabilities: [
      "REST design, DTO validation, Swagger",
      "Stateless JWT and RBAC",
      "Razorpay, RazorpayX, webhooks",
      "PostgreSQL, TypeORM migrations",
    ],
  },
  {
    title: "Full-Stack Applications",
    summary: "React and Next.js interfaces on top of dependable APIs.",
    capabilities: [
      "Multi-role dashboards and admin portals",
      "App Router server/client rendering",
      "Accessible form workflows",
      "Component-driven UI",
    ],
  },
  {
    title: "Real-Time Applications",
    summary: "Event-driven channels for live status and coordination.",
    capabilities: [
      "WebSocket / Socket.IO channels",
      "Booking and technician dispatch updates",
      "In-app notifications",
    ],
  },
  {
    title: "Tested & Hardened Services",
    summary: "Defensive practices at every API boundary.",
    capabilities: [
      "Automated Jest and Supertest suites",
      "Rate limiting, Helmet, CORS, CSRF",
      "Docker Compose and Git workflows",
    ],
  },
];

export function WhatIBuildSection() {
  return (
    <section
      id="what-i-build"
      className="py-[64px] min-[901px]:py-[92px] border-b border-[var(--line)]"
    >
      <Container size="reference">
        {/* Reference Eyebrow & Editorial Heading */}
        <div className="mb-8 min-[901px]:mb-10">
          <span className="block font-mono font-medium text-[12px] tracking-[0.14em] uppercase text-[var(--acc)]">
            What I Build
          </span>
          <h2 className="text-[clamp(30px,5vw,50px)] font-bold leading-[1.1] tracking-[-0.03em] mt-[10px] mb-[14px] text-[var(--text)]">
            Systems built for{" "}
            <em className="not-italic text-[var(--acc)]">reliability.</em>
          </h2>
        </div>

        {/* Reference 4-Column .caps Grid */}
        <div className="grid grid-cols-4 max-[900px]:grid-cols-2 max-[520px]:grid-cols-1 gap-[14px]">
          {CAPABILITY_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-[22px] bg-[var(--surf)] border border-[var(--line)] p-[26px] flex flex-col"
            >
              <h3 className="text-[19px] font-bold text-[var(--text)] m-0 mb-2">
                {group.title}
              </h3>
              <p className="text-[15px] text-[var(--sec)] leading-[1.55] m-0">
                {group.summary}
              </p>
              <ul className="list-disc pl-4 mt-3 text-[14px] text-[var(--sec)] space-y-1.5">
                {group.capabilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
