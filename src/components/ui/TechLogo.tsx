import React from "react";

interface TechLogoProps {
  name: string;
  className?: string;
}

/**
 * Lightweight inline SVG brand and technical marks for verified stack technologies.
 * Inherits currentColor so contrast adapts automatically across dark and light themes.
 */
export function TechLogo({ name, className = "w-5 h-5" }: TechLogoProps) {
  const key = name.toLowerCase();

  if (key.includes("postgresql")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M12 3C7.5 3 4.5 5.8 4.5 9.8c0 3.2 1.8 5.6 3.5 7.2l1.2 3.5c.3.8 1.4.9 1.8.1l1-2 1 2c.4.8 1.5.7 1.8-.1l1.2-3.5c1.7-1.6 3.5-4 3.5-7.2C19.5 5.8 16.5 3 12 3Z" />
        <circle cx="9.2" cy="9.5" r="0.9" fill="currentColor" stroke="none" />
        <circle cx="14.8" cy="9.5" r="0.9" fill="currentColor" stroke="none" />
        <path d="M12 11.5v5" />
      </svg>
    );
  }

  if (key === "react") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    );
  }

  if (key.includes("node.js")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M12 2.5 20.5 7.2v9.6L12 21.5l-8.5-4.7V7.2L12 2.5Z" />
        <path d="M9.5 15V9.5l5 5.5V9.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes("nestjs")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M5 18.5C5 13 8 8.5 13.5 7c1.8-.5 3.5-1.6 4.5-3.2.8 2.2.7 4.8-.3 7 1.2 1.2 1.8 2.9 1.8 4.7 0 2.8-2.2 4.5-5 4.5H9.5" />
        <path d="M8.5 16.5c1-2.5 3-4.2 5.8-4.5" />
      </svg>
    );
  }

  if (key.includes("typescript")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M7.5 11.5h4.5M9.75 11.5V17" />
        <path d="M16.8 12.1c-.4-.4-1-.6-1.6-.6-1 0-1.7.5-1.7 1.3 0 .8.6 1.1 1.7 1.4 1.1.3 1.8.7 1.8 1.6 0 .9-.8 1.4-1.9 1.4-.8 0-1.5-.3-2-.8" />
      </svg>
    );
  }

  if (key.includes("javascript")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M10.5 11.5v4.2c0 1-.6 1.6-1.6 1.6-.6 0-1.1-.2-1.4-.6" />
        <path d="M16.8 12.1c-.4-.4-1-.6-1.6-.6-1 0-1.7.5-1.7 1.3 0 .8.6 1.1 1.7 1.4 1.1.3 1.8.7 1.8 1.6 0 .9-.8 1.4-1.9 1.4-.8 0-1.5-.3-2-.8" />
      </svg>
    );
  }

  if (key === "sql" || key.includes("mysql") || key.includes("dbms") || key.includes("dbgate")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <ellipse cx="12" cy="6.5" rx="7.5" ry="2.8" />
        <path d="M4.5 6.5v5.5c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6.5" />
        <path d="M4.5 12v5.5c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V12" />
      </svg>
    );
  }

  if (key === "java") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M6 12h9.5v4.2a4.5 4.5 0 0 1-4.5 4.5h-.5A4.5 4.5 0 0 1 6 16.2V12Z" />
        <path d="M15.5 13h2a2 2 0 0 1 0 4h-2" />
        <path d="M9 7.5c0-1.2 1.2-1.8 1.2-3M12.5 7.5c0-1.2 1.2-1.8 1.2-3" />
      </svg>
    );
  }

  if (key.includes("c / c++")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z" />
        <path d="M12.5 9.2a3.5 3.5 0 1 0 0 5.6M15.5 12h3M17 10.5v3" />
      </svg>
    );
  }

  if (key.includes("next.js")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9.25" />
        <path d="M8.5 15.5v-7l8 10" />
        <path d="M15.5 8.5v4.5" />
      </svg>
    );
  }

  if (key.includes("tailwind")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M4.5 10.5c1-3 3-4.5 5.5-4.5 3.5 0 4 2.5 6 3 1.5.4 2.8-.2 3.5-1.5-1 3-3 4.5-5.5 4.5-3.5 0-4-2.5-6-3-1.5-.4-2.8.2-3.5 1.5Z" />
        <path d="M4.5 16.5c1-3 3-4.5 5.5-4.5 3.5 0 4 2.5 6 3 1.5.4 2.8-.2 3.5-1.5-1 3-3 4.5-5.5 4.5-3.5 0-4-2.5-6-3-1.5-.4-2.8.2-3.5 1.5Z" />
      </svg>
    );
  }

  if (key.includes("html5") || key.includes("html")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="m4.5 4 1.5 14.5L12 20.5l6-2L19.5 4h-15Z" />
        <path d="M8.5 9h7M9 12.5h6l-.4 3.2-2.6.8-2.6-.8" />
      </svg>
    );
  }

  if (key.includes("gsap")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M15.5 9.5A4.2 4.2 0 1 0 16 13h-3.5" />
      </svg>
    );
  }

  if (key.includes("redux")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M14.5 7.5a3.5 3.5 0 0 0-5 0C7.5 9.5 7.5 14 10 16.5" />
        <path d="M9.5 16.5a3.5 3.5 0 0 0 5 0c2-2 2-6.5-.5-9" />
        <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (key.includes("express")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M4 15.5V8.5h5M4 12h4M13 8.5l6 7M19 8.5l-6 7" />
      </svg>
    );
  }

  if (key.includes("rest") || key.includes("networks")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M7 8h11l-3-3M17 16H6l3 3" />
      </svg>
    );
  }

  if (key.includes("socket.io") || key.includes("supabase")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9.25" />
        <path d="m13 7-4 5.5h3.5L11 17l4-5.5h-3.5L13 7Z" />
      </svg>
    );
  }

  if (key.includes("webhooks")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <circle cx="12" cy="6.5" r="2.2" />
        <circle cx="6.5" cy="16.5" r="2.2" />
        <circle cx="17.5" cy="16.5" r="2.2" />
        <path d="M10.8 8.4 7.7 14.5M13.2 8.4l3.1 6.1M8.7 16.5h6.6" />
      </svg>
    );
  }

  if (key.includes("redis")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="m12 4 8 4-8 4-8-4 8-4Z" />
        <path d="m4 12 8 4 8-4M4 16l8 4 8-4" />
      </svg>
    );
  }

  if (key.includes("typeorm")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <rect x="4" y="5" width="7" height="5" rx="1" />
        <rect x="13" y="14" width="7" height="5" rx="1" />
        <path d="M11 7.5h4.5v6.5" />
      </svg>
    );
  }

  if (key.includes("mongodb")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M12 3c3.5 3.8 5 7.1 5 10.2 0 3.2-2.1 5.6-5 6.8-2.9-1.2-5-3.6-5-6.8C7 10.1 8.5 6.8 12 3Z" />
        <path d="M12 7v14" />
      </svg>
    );
  }

  if (key.includes("prisma")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M12 3.5 4.5 17.5l7.5 3 7.5-4.5L12 3.5Z" />
        <path d="M12 3.5v17" />
      </svg>
    );
  }

  if (key.includes("razorpay")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="m14.5 3.5-6 9.5h5l-4 7.5 8.5-10.5h-5l1.5-6.5Z" />
      </svg>
    );
  }

  if (key.includes("aws")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M6.5 15.5h11a3.5 3.5 0 0 0 .6-6.95A5 5 0 0 0 8.4 7.2 4 4 0 0 0 6.5 15.5Z" />
        <path d="M5 18.5c4.2 2.2 9.8 2.2 14 0" />
      </svg>
    );
  }

  if (key.includes("vercel")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M12 4.5 20.5 19h-17L12 4.5Z" />
      </svg>
    );
  }

  if (key.includes("nginx")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M12 3 20 7.5v9L12 21l-8-4.5v-9L12 3Z" />
        <path d="M9 15.5v-7l6 7v-7" />
      </svg>
    );
  }

  if (key === "github") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    );
  }

  if (key === "git" || key.includes("git & github")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <circle cx="7" cy="6" r="2" />
        <circle cx="7" cy="18" r="2" />
        <circle cx="17" cy="9" r="2" />
        <path d="M7 8v8M17 11c0 3-3 4-10 4" />
      </svg>
    );
  }

  if (key.includes("github actions")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" />
        <path d="m10 8.5 5.5 3.5L10 15.5v-7Z" />
      </svg>
    );
  }

  if (key.includes("linux") || key.includes("shell")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
        <path d="m7.5 10 2.5 2-2.5 2M12 14h4" />
      </svg>
    );
  }

  if (key.includes("docker")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M7 9h3v3H7zM10 9h3v3h-3zM13 9h3v3h-3zM10 6h3v3h-3z" />
        <path d="M3.5 12.5h15.5c1.5 0 2-.8 2-1.5-.8-.2-1.8 0-2.3.5-.5 4.2-3.3 7-7.7 7-4.5 0-7.5-2.6-7.5-6Z" />
      </svg>
    );
  }

  if (
    key.includes("jwt") ||
    key.includes("rbac") ||
    key.includes("csrf") ||
    key.includes("helmet") ||
    key.includes("rate limiting") ||
    key.includes("bcrypt")
  ) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M12 3.5 5 6.5v5.2c0 4.4 3 8.1 7 9.3 4-1.2 7-4.9 7-9.3V6.5l-7-3Z" />
        <path d="m9.5 12 1.8 1.8 3.4-3.6" />
      </svg>
    );
  }

  if (key.includes("jest") || key.includes("supertest") || key.includes("class-validator")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <path d="m8.5 12.2 2.3 2.3 4.7-4.8" />
      </svg>
    );
  }

  if (key.includes("swagger") || key.includes("openapi")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M9 5c-1.5 0-2 .8-2 2.2V10c0 1-.8 1.8-1.8 2 1 .2 1.8 1 1.8 2v2.8c0 1.4.5 2.2 2 2.2M15 5c1.5 0 2 .8 2 2.2V10c0 1 .8 1.8 1.8 2-1 .2-1.8 1-1.8 2v2.8c0 1.4-.5 2.2-2 2.2" />
      </svg>
    );
  }

  if (key.includes("postman")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" />
        <path d="m9 15 6.5-6.5M11.5 8.5h4v4" />
      </svg>
    );
  }

  if (key.includes("vs code")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="m16.5 4.5-9 8.5-3.5-2.5v3L7.5 11l9 8.5 3.5-1.7V6.2l-3.5-1.7Z" />
      </svg>
    );
  }

  if (key.includes("puppeteer")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M7 3.5h7l4.5 4.5v12.5a1.5 1.5 0 0 1-1.5 1.5H7a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 7 3.5Z" />
        <path d="M14 3.5V8h4.5M8.5 13h7M8.5 16.5h4.5" />
      </svg>
    );
  }

  if (key.includes("fast2sms") || key.includes("twilio")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M4.5 6.5A2.5 2.5 0 0 1 7 4h10a2.5 2.5 0 0 1 2.5 2.5v7A2.5 2.5 0 0 1 17 16h-6l-4 3.5V16H7a2.5 2.5 0 0 1-2.5-2.5v-7Z" />
        <path d="M8.5 9.5h7M8.5 12.5h4.5" />
      </svg>
    );
  }

  if (key.includes("react query")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="7.5" strokeDasharray="3.5 2.5" />
        <path d="M12 7.5v4.5l3 2" />
      </svg>
    );
  }

  if (key.includes("maplibre") || key.includes("nominatim")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M12 21s6-5.3 6-10.5a6 6 0 1 0-12 0C6 15.7 12 21 12 21Z" />
        <circle cx="12" cy="10.5" r="2" />
      </svg>
    );
  }

  if (key.includes("open-meteo") || key.includes("rainviewer")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M7.5 16.5h9.2a3.8 3.8 0 0 0 .4-7.58A5 5 0 0 0 7.4 7.7 4 4 0 0 0 7.5 16.5Z" />
        <path d="M9.5 19.5v1.5M12.5 19.5v1.5M15.5 19.5v1.5" />
      </svg>
    );
  }

  if (key.includes("framer")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M6 4h12v6H12L6 4ZM6 10h6l6 6H6v-6ZM6 16h6v4l-6-4Z" />
      </svg>
    );
  }

  // Fallback for CS fundamentals (OOP, DSA, System Design)
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
      <path d="M10.5 7.25h6.25v6.25M7.25 10.5v6.25h6.25" />
    </svg>
  );
}
