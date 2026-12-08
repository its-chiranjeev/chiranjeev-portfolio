import { ProjectCaseStudy } from "@/types/project";

export const projectsData: ProjectCaseStudy[] = [
  {
    slug: "poojawala",
    title: "Poojawala",
    tagline: "Multi-Role Devotional Services & Puja Booking Backend Platform",
    shortDescription:
      "A domain-driven backend system supporting offline ritual bookings, practitioner dispatch filtering, on-site OTP verification, and Razorpay payment workflows.",
    category: "Professional Experience",
    role: "Backend Developer Intern",
    organization: "Digixito Media Pvt. Ltd.",
    duration: "2026",
    featured: true,
    published: true,
    order: 1,
    domainLabel: "E-Commerce & Devotional Services",
    githubUrl: "https://github.com/its-chiranjeev/poojawala",
    frontendGithubUrl: "https://github.com/its-chiranjeev/1pooja",
    liveUrl: "https://1pooja.com/",
    thumbnail: "/images/projects/poojawala/poojawala-cover.webp",
    coverImage: "/images/projects/poojawala/poojawala-cover.webp",
    coverImageAlt:
      "1Pooja (Poojawala) product showcase showing desktop and mobile devotional booking interfaces.",
    heroShowcase: [
      {
        src: "/images/projects/poojawala/poojawala-cover.webp",
        alt: "1Pooja (Poojawala) product showcase showing desktop and mobile devotional booking interfaces.",
        label: "Product Overview",
        caption: "1Pooja web & mobile devotional booking experience",
      },
      {
        src: "/images/projects/poojawala/poojawala-panels.webp",
        alt: "1Pooja (Poojawala) connected ecosystem showing Customer site, Purohit dashboard, Admin panel, and Astrologer dashboard.",
        label: "Connected Panels",
        caption: "Four connected portals: Customer, Purohit, Astrologer & Admin",
      },
    ],
    gallery: [
      "/images/projects/poojawala/showcase/poojawala-showcase-customer.webp",
      "/images/projects/poojawala/showcase/poojawala-showcase-admin.webp",
      "/images/projects/poojawala/showcase/poojawala-showcase-purohit.webp",
      "/images/projects/poojawala/showcase/poojawala-showcase-tablet.webp",
      "/images/projects/poojawala/showcase/poojawala-showcase-mobile.webp",
    ],
    techStack: [
      { name: "NestJS", category: "Backend" },
      { name: "TypeScript", category: "Backend" },
      { name: "Node.js", category: "Backend" },
      { name: "PostgreSQL", category: "Database" },
      { name: "TypeORM", category: "Database" },
      { name: "JWT & RBAC", category: "Security" },
      { name: "CSRF Guard", category: "Security" },
      { name: "Razorpay SDK", category: "Cloud" },
      { name: "Puppeteer", category: "Tools" },
      { name: "Socket.IO", category: "Backend" },
      { name: "Fast2SMS", category: "Cloud" },
      { name: "AWS S3", category: "Cloud" },
    ],
    sections: [
      {
        id: "poojawala-overview",
        sectionNumber: "01",
        title: "Platform Overview & Problem Statement",
        type: "overview",
        problemStatement:
          "Devotional ritual bookings traditionally rely on fragmented, unverified personal referrals without standard pricing, confirmed schedules, or secure payment channels. The platform required a structured backend to govern bookings, verify practitioners, and automate financial workflows across distinct customer, purohit, and administrative stakeholders.",
        objectives: [
          "Establish role-based access control governing Customer, Purohit, Astrologer, and Admin permissions.",
          "Build multi-stage booking workflows supporting both offline in-person ceremonies and online rituals.",
          "Implement location-based practitioner discovery with qualification and schedule conflict checks.",
          "Automate transaction tracking through Razorpay payment links and headless PDF tax invoice rendering.",
        ],
      },
      {
        id: "poojawala-architecture",
        sectionNumber: "02",
        title: "System Architecture & Gateway Topology",
        type: "architecture",
        summary:
          "Team platform architecture at Digixito Media Pvt. Ltd.: a modular NestJS monorepo behind a unified Node.js reverse proxy gateway (port 3000) routing to domain services (ports 8010–8012) over shared PostgreSQL entities and Socket.IO rooms.",
        components: [
          {
            name: "Reverse Proxy Gateway",
            role: "Unified entry point routing HTTP requests, handling CORS preflight, and proxying WebSocket upgrades.",
            portOrLayer: "Port 3000",
          },
          {
            name: "Authentication Service",
            role: "Manages registration, dual-channel OTPs, JWT issuance, Google OAuth, and secure cookie storage.",
            portOrLayer: "Port 8010",
          },
          {
            name: "Core Domain & Booking Service",
            role: "Handles ritual catalog, service availability, booking state machine, and Socket.IO notification rooms.",
            portOrLayer: "Port 8011",
          },
          {
            name: "Payment & Invoicing Service",
            role: "Coordinates Razorpay payment links, HMAC-SHA256 webhook reconciliation, and Puppeteer PDF generation.",
            portOrLayer: "Port 8012",
          },
        ],
        flowSteps: [
          {
            step: "01",
            title: "Client Request Ingress",
            description: "Traffic enters via reverse proxy on port 3000; authentication and CSRF headers are validated.",
          },
          {
            step: "02",
            title: "Domain Routing",
            description: "Requests are dispatched to auth, booking, or payment microservices based on route patterns.",
          },
          {
            step: "03",
            title: "Real-time Notification",
            description: "Socket.IO gateway broadcasts booking assignment and status updates to subscribed client rooms.",
          },
        ],
      },
      {
        id: "poojawala-contributions",
        sectionNumber: "03",
        title: "Individual Backend Contributions",
        type: "contributions",
        items: [
          {
            title: "Role-Based Access Control (RBAC) & Guards",
            description:
              "Engineered stateless JWT authorization with role-restricted guards across Customer, Purohit, and Admin endpoints, enforcing double-submit CSRF cookie protection.",
            tags: ["JWT", "RBAC", "Guards", "Security"],
          },
          {
            title: "Purohit Assignment & Availability Query",
            description:
              "Built query workflows to identify candidate Purohits based on ritual qualifications, service radius matching, and active schedule conflict exclusion.",
            tags: ["TypeORM", "QueryBuilder", "Availability"],
          },
          {
            title: "On-Site Physical Arrival Verification",
            description:
              "Implemented ritual commencement verification via a secure 4-digit OTP ('startOtp') validated on-site upon the practitioner's physical arrival.",
            tags: ["OTP Verification", "Booking State"],
          },
          {
            title: "Booking Cancellation & Status Workflows",
            description:
              "Developed cancellation endpoints enforcing policy constraints, updating booking state machines, and emitting audit notifications.",
            tags: ["State Machine", "Lifecycle"],
          },
          {
            title: "Paginated Catalog & Search Filters",
            description:
              "Engineered paginated queries with multi-parameter filtering for service types, location boundaries, and date availability.",
            tags: ["Pagination", "Filtering", "PostgreSQL"],
          },
        ],
      },
      {
        id: "poojawala-features",
        sectionNumber: "04",
        title: "Key Functional Capabilities",
        type: "key-features",
        features: [
          {
            title: "Location-Based Service Validation",
            description: "Pre-registration validation confirming service availability by target city, state, and geographic radius.",
          },
          {
            title: "Razorpay Financial Reconciliation",
            description: "Payment link creation for token deposits and balance settlements with HMAC-SHA256 webhook confirmation.",
          },
          {
            title: "Automated Tax Invoicing",
            description: "Dynamic generation of GST-compliant PDF invoices using headless Puppeteer with S3 storage upload.",
          },
          {
            title: "Socket.IO Real-time Channels",
            description: "Live status event delivery notifying customers and practitioners of booking confirmations and schedule alerts.",
          },
        ],
      },
      {
        id: "poojawala-challenges",
        sectionNumber: "05",
        title: "Engineering Decisions, Challenges & Trade-offs",
        type: "challenges-solutions",
        items: [
          {
            challenge: "Preventing schedule overlaps during practitioner booking assignment.",
            solution:
              "Formulated composite SQL conditions in TypeORM QueryBuilder checking existing active bookings within the requested time window plus travel buffers. Trade-off: application-level check-then-insert reduces common overlaps without schema locks, but lacks PostgreSQL EXCLUDE constraints or pessimistic row locks (SELECT ... FOR UPDATE) under simultaneous concurrent bursts.",
            context: "Scheduling & Concurrency",
          },
          {
            challenge: "Ensuring idempotency during Razorpay webhook retries.",
            solution:
              "Stored incoming Razorpay event IDs and transaction tokens, executing booking status transitions inside database transactions to prevent duplicate state updates.",
            context: "Payment Gateway",
          },
          {
            challenge: "Coupling from shared database entities across NestJS services.",
            solution:
              "Auth (8010), Booking (8011), and Payment (8012) shared one PostgreSQL database and TypeORM entity layer. Trade-off: enabled fast relational queries and straightforward transactions during internship delivery, at the cost of tight schema coupling across services.",
            context: "Data Ownership",
          },
          {
            challenge: "Location-based practitioner filtering without dedicated geospatial extensions.",
            solution:
              "Implemented distance filtering via coordinate bounding and Haversine calculations in TypeORM queries rather than PostGIS GIST indexes—adequate for city-level datasets, with PostGIS indexing as the planned scaling path.",
            context: "Geospatial Queries",
          },
        ],
      },
      {
        id: "poojawala-gallery",
        sectionNumber: "06",
        eyebrow: "06 // PRODUCT EXPERIENCE",
        title: "Interactive Application Interface & Workflow Gallery",
        type: "gallery",
        description:
          "Explore the multi-role platform experience, including customer booking, marketplace administration, Purohit operations and authentication workflows.",
        featuredShowcase: [
          {
            id: "showcase-customer",
            slug: "customer-website-experience",
            title: "Customer Website Experience",
            subtitle: "Devotee Mobile Ritual Discovery",
            role: "Customer / Devotee",
            roleBadge: "Devotee Portal",
            description:
              "Mobile-first devotional ritual discovery guiding devotees through sacred ceremony catalogs, verified purohit selection, and transparent booking.",
            artworkSrc: "/images/projects/poojawala/showcase/poojawala-showcase-customer.webp",
            artworkType: "promotional-mockup",
            deviceMeta: "iPhone 15 Pro • Mobile Web Experience",
            width: 1024,
            height: 576,
            techTags: ["Mobile First", "Ceremony Booking", "Devotee Flow"],
          },
          {
            id: "showcase-admin",
            slug: "super-admin-dashboard",
            title: "Super Admin Dashboard",
            subtitle: "Centralized Marketplace Governance",
            role: "Super Admin",
            roleBadge: "Platform Admin",
            description:
              "Administrative control center governing aggregate marketplace revenue (₹2,38,474+), partner approval queues, customer orders, and transaction reconciliation.",
            artworkSrc: "/images/projects/poojawala/showcase/poojawala-showcase-admin.webp",
            artworkType: "promotional-mockup",
            deviceMeta: "MacBook Pro • Desktop Application",
            width: 1024,
            height: 576,
            techTags: ["Marketplace Analytics", "Partner Approvals", "Reconciliation"],
          },
          {
            id: "showcase-purohit",
            slug: "purohit-partner-dashboard",
            title: "Purohit Partner Dashboard",
            subtitle: "Practitioner Workspace & Earnings",
            role: "Vedic Purohit",
            roleBadge: "Purohit Partner",
            description:
              "Dedicated practitioner workspace providing Vedic pandits with real-time earnings ledger (₹28,170), active assignment schedules, and on-site OTP arrival verification.",
            artworkSrc: "/images/projects/poojawala/showcase/poojawala-showcase-purohit.webp",
            artworkType: "promotional-mockup",
            deviceMeta: "MacBook Pro • Desktop Application",
            width: 1024,
            height: 576,
            techTags: ["Earnings Ledger", "Schedule Dispatch", "Arrival Verification"],
          },
          {
            id: "showcase-tablet",
            slug: "tablet-operations-experience",
            title: "Tablet Experience",
            subtitle: "Touch-Optimized Operations & Scheduling",
            role: "Operations & Admin",
            roleBadge: "Tablet Surface",
            description:
              "Touch-optimized tablet interface designed for platform coordinators to manage daily puja schedules, partner verification, and on-ground service availability.",
            artworkSrc: "/images/projects/poojawala/showcase/poojawala-showcase-tablet.webp",
            artworkType: "promotional-mockup",
            deviceMeta: "iPad Pro • Touch Surface Interface",
            width: 1024,
            height: 576,
            techTags: ["Touch Interface", "Live Monitoring", "Operations Portal"],
          },
          {
            id: "showcase-mobile",
            slug: "mobile-devotee-journey",
            title: "Mobile Experience",
            subtitle: "Handheld Ritual Discovery & Booking",
            role: "Customer / Devotee",
            roleBadge: "Mobile Flow",
            description:
              "Streamlined handheld ritual discovery and instant booking flow, connecting devotees with verified Vedic pandits, auspicious muhurats, and sacred samagri in under 5 minutes.",
            artworkSrc: "/images/projects/poojawala/showcase/poojawala-showcase-mobile.webp",
            artworkType: "promotional-mockup",
            deviceMeta: "iPhone • Handheld Booking Flow",
            width: 1024,
            height: 576,
            techTags: ["Instant Booking", "Verified Pandits", "Handheld UX"],
          },
        ],
      },
    ],
  },
  {
    slug: "hichandra",
    title: "HiChandra",
    tagline: "On-Demand Home Services Booking & Technician Dispatch Platform",
    shortDescription:
      "A modular backend platform managing on-demand technician bookings, radius-based dispatch, dynamic itemized pricing, and Razorpay/RazorpayX payment lifecycles.",
    category: "Professional Experience",
    role: "Backend Developer Intern",
    organization: "Digixito Media Pvt. Ltd.",
    duration: "2026",
    featured: true,
    published: true,
    order: 2,
    domainLabel: "Home Services",
    githubUrl: "https://github.com/its-chiranjeev/HiChandra",
    thumbnail: "/images/projects/hichandra/hichandra-cover.webp",
    coverImage: "/images/projects/hichandra/hichandra-cover.webp",
    coverImageAlt:
      "HiChandra home services platform showcase featuring customer mobile booking and technician dispatch.",
    heroShowcase: [
      {
        src: "/images/projects/hichandra/hichandra-cover.webp",
        alt: "HiChandra home services platform showcase featuring customer mobile booking and technician dispatch.",
        label: "Product Overview",
        caption: "HiChandra on-demand home services & technician dispatch",
      },
      {
        src: "/images/projects/hichandra/hichandra-panels.webp",
        alt: "HiChandra connected architecture showing Admin panel, Technician dashboard, and Customer app.",
        label: "Connected Panels",
        caption: "Three connected portals: Admin panel, Technician dashboard & Customer app",
      },
    ],
    techStack: [
      { name: "NestJS", category: "Backend" },
      { name: "TypeScript", category: "Backend" },
      { name: "Node.js", category: "Backend" },
      { name: "PostgreSQL", category: "Database" },
      { name: "TypeORM", category: "Database" },
      { name: "Socket.IO", category: "Backend" },
      { name: "Razorpay", category: "Cloud" },
      { name: "RazorpayX", category: "Cloud" },
      { name: "AWS S3", category: "Cloud" },
      { name: "Puppeteer", category: "Tools" },
      { name: "Twilio SMS", category: "Cloud" },
      { name: "bcryptjs", category: "Security" },
    ],
    sections: [
      {
        id: "hichandra-overview",
        sectionNumber: "01",
        title: "Project Scope & Domain Requirements",
        type: "overview",
        problemStatement:
          "Urban home service delivery demands fast technician dispatch, transparent multi-factor pricing, OTP-validated service commencement, and split financial flows between customer payments and contractor payouts.",
        objectives: [
          "Build an automated booking lifecycle with verified status progressions from pending to completion.",
          "Implement proximity-based technician matching utilizing spatial coordinates and operating radii.",
          "Engineer a dynamic pricing engine computing distance charges, emergency rates, and statutory taxes.",
          "Integrate customer payment links and contractor payout pipelines.",
        ],
      },
      {
        id: "hichandra-architecture",
        sectionNumber: "02",
        title: "Architecture & Service Topology",
        type: "architecture",
        summary:
          "Team platform architecture at Digixito Media Pvt. Ltd.: a dual-microservice NestJS monorepo behind a Node.js reverse proxy gateway (proxy.js on port 9000) sharing PostgreSQL entities and Socket.IO channels.",
        components: [
          {
            name: "Reverse Proxy (proxy.js)",
            role: "Public ingress listening on port 9000, routing API calls and forwarding WebSocket upgrades.",
            portOrLayer: "Port 9000",
          },
          {
            name: "Auth Service",
            role: "Manages technician/customer registration, OTP delivery, dual-token JWT sessions, and credential security.",
            portOrLayer: "Port 8000 / 5000",
          },
          {
            name: "User & Booking Service",
            role: "Coordinates service catalog, technician KYC, address geolocation, booking state transitions, and payouts.",
            portOrLayer: "Port 8001 / 5001",
          },
        ],
      },
      {
        id: "hichandra-contributions",
        sectionNumber: "03",
        title: "Individual Backend Contributions",
        type: "contributions",
        items: [
          {
            title: "Booking State Machine Implementation",
            description:
              "Engineered the full lifecycle state machine (PENDING -> ACCEPTED -> ENROUTE -> ARRIVED -> ONGOING -> COMPLETED), requiring two-factor OTP verification for job commencement and finish.",
            tags: ["State Machine", "Lifecycle", "TypeORM"],
          },
          {
            title: "Location-Based Technician Assignment",
            description:
              "Implemented geographic candidate discovery applying distance calculations against technician operating radii to match available specialists.",
            tags: ["Spatial Query", "Haversine", "Algorithms"],
          },
          {
            title: "Razorpay Customer Payments & RazorpayX Payouts",
            description:
              "Integrated Razorpay checkout links for upfront payments and configured administrative payout logging and settlement pipelines with RazorpayX.",
            tags: ["Razorpay", "RazorpayX", "FinTech"],
          },
          {
            title: "Automated Tax Invoice Generation",
            description:
              "Built an automated invoice generation pipeline with headless Puppeteer, creating itemized PDF invoices stored in AWS S3 with presigned download URLs.",
            tags: ["Puppeteer", "AWS S3", "PDF Engine"],
          },
          {
            title: "Scheduled Status Automation",
            description:
              "Configured scheduled background tasks for expired booking cleanups and timely status reconciliations.",
            tags: ["Cron", "Task Scheduling"],
          },
        ],
      },
      {
        id: "hichandra-challenges",
        sectionNumber: "04",
        title: "Engineering Decisions, Challenges & Trade-offs",
        type: "challenges-solutions",
        items: [
          {
            challenge: "Calculating dynamic price breakdowns factoring base rates, excess distance, surge windows, and GST.",
            solution:
              "Created a modular pricing utility that calculates itemized costs deterministically and persists immutable price snapshots on the booking record at checkout so retrospective tariff edits never alter historical bookings.",
            context: "Pricing Engine",
          },
          {
            challenge: "Secure storage and controlled access for technician KYC identity documents.",
            solution:
              "Configured AWS S3 object storage with private bucket policies and short-lived presigned URLs for authorized administrative review.",
            context: "Security & Storage",
          },
          {
            challenge: "Shared persistence and distance matching trade-offs across dual services.",
            solution:
              "Auth and Booking services shared PostgreSQL entities, and technician matching used Haversine distance queries without PostGIS spatial indexing. Trade-off: kept deployment simple during internship delivery while leaving independent schema isolation and spatial indexing as future upgrades.",
            context: "Architecture Trade-offs",
          },
        ],
      },
      {
        id: "hichandra-results",
        sectionNumber: "05",
        title: "Outcomes & Key Learnings",
        type: "results",
        bulletPoints: [
          "Implemented multi-stage transactional booking lifecycles with two-party OTP commencement and completion verification.",
          "Maintained clean module boundaries across authentication, domain booking logic, and Razorpay/RazorpayX payment pipelines.",
          "Gained hands-on internship experience with asynchronous webhook verification, S3 presigned URLs, and Puppeteer PDF invoice rendering.",
        ],
        takeaways: [
          "State machines with immutable transition guards prevent invalid intermediate booking states.",
          "Preserving financial calculation snapshots at the moment of booking prevents discrepancies during retrospective accounting.",
        ],
      },
    ],
  },
  {
    slug: "nimbus-weather",
    title: "Nimbus Weather",
    tagline:
      "Location-first weather intelligence with interactive precipitation radar and strict data integrity.",
    shortDescription:
      "A responsive Next.js 16 weather engineering project featuring explicit user-initiated geolocation, OpenStreetMap reverse geocoding, nullable metric normalization, versioned weather caching, and MapLibre GL precipitation radar.",
    category: "Independent Development",
    role: "Creator & Full-Stack Engineer",
    duration: "2026",
    featured: false,
    published: true,
    order: 3,
    domainLabel: "Weather & Mapping",
    githubUrl: "https://github.com/its-chiranjeev/nimbus-weather",
    thumbnail: "/images/projects/nimbus-weather/nimbus-weather-cover.webp",
    coverImage: "/images/projects/nimbus-weather/nimbus-weather-cover.webp",
    coverImageAlt:
      "Nimbus Weather showcase displaying mobile Today conditions, Locations manager with reverse-geocoded device location, and interactive MapLibre precipitation radar.",
    techStack: [
      { name: "Next.js 16", category: "Frontend" },
      { name: "React", category: "Frontend" },
      { name: "TypeScript", category: "Frontend" },
      { name: "Tailwind CSS v4", category: "Frontend" },
      { name: "React Query", category: "Frontend" },
      { name: "MapLibre GL", category: "Frontend" },
      { name: "Framer Motion", category: "Frontend" },
      { name: "Open-Meteo", category: "Cloud" },
      { name: "OpenStreetMap Nominatim", category: "Cloud" },
      { name: "RainViewer", category: "Cloud" },
    ],
    sections: [
      {
        id: "nimbus-overview",
        sectionNumber: "01",
        title: "Project Overview & Engineering Goals",
        type: "overview",
        problemStatement:
          "Many demo weather apps ship with hardcoded default cities, fabricate zero values when observations are missing, lack reverse geocoding for GPS coordinates, and leak stale responses during rapid location switching.",
        objectives: [
          "Deliver current conditions, hourly forecasts, multi-day outlooks, air-quality classification (US & European AQI), and interactive RainViewer precipitation radar.",
          "Eliminate hardcoded launch cities via an intentional location onboarding flow and explicit, user-initiated Browser Geolocation.",
          "Preserve nullable weather metrics (UV index, visibility, sunrise/sunset, AQI) so unavailable observations render honestly rather than as fabricated zeros.",
          "Separate current device location, active weather location, saved locations, recent searches, and preferred default location using normalized 4-decimal coordinate IDs.",
        ],
      },
      {
        id: "nimbus-architecture",
        sectionNumber: "02",
        title: "Location-First Architecture & API Layer",
        type: "architecture",
        summary:
          "Nimbus pairs Next.js 16 App Router API proxy routes (/api/weather, /api/geocode, /api/reverse-geocode, /api/radar) with React Query caching, AbortSignal cancellation, and versioned localStorage persistence (nimbus.state.v2 and nimbus.weather.cache.v2.*).",
        components: [
          {
            name: "useNimbusStore & Cache Layer",
            role: "Separates currentDeviceLocation, activeLocation, savedLocations, recentSearches, and defaultLocationId with strict coordinate and schema validation.",
            portOrLayer: "Client State & Storage",
          },
          {
            name: "Next.js Route Handlers (/api/*)",
            role: "Normalizes Open-Meteo weather/AQI, OpenStreetMap Nominatim geocode/reverse-geocode, and RainViewer radar frame feeds with provider attribution.",
            portOrLayer: "API Integration Layer",
          },
          {
            name: "MapLibre GL + RainViewer Radar",
            role: "Renders interactive tile maps with custom Next.js 16 Turbopack worker configuration (/maplibre-gl-worker.mjs) and 12-frame precipitation playback.",
            portOrLayer: "WebGL Visualization",
          },
        ],
        flowSteps: [
          {
            step: "01",
            title: "Explicit Location Onboarding",
            description:
              "First-time visitors start with zero hardcoded cities and choose either manual Nominatim search or user-initiated browser geolocation.",
          },
          {
            step: "02",
            title: "Coordinate Normalization & Reverse Geocode",
            description:
              "Coordinates are bounds-checked via isValidCoordinates(), mapped to 4-decimal location IDs, and resolved to locality labels via /api/reverse-geocode.",
          },
          {
            step: "03",
            title: "Versioned Cache & Abort-Safe Fetch",
            description:
              "React Query propagates AbortSignal to prevent stale location races while validateCachedWeatherEntry() rejects mismatched or corrupted offline caches.",
          },
        ],
      },
      {
        id: "nimbus-features",
        sectionNumber: "03",
        title: "Core Capabilities & Geolocation Resilience",
        type: "key-features",
        features: [
          {
            title: "Privacy-Conscious Geolocation Flow",
            description:
              "Requests browser coordinates only on explicit user action and handles permission-denied, position-unavailable, timeout, and unsupported-browser states cleanly.",
          },
          {
            title: "OpenStreetMap Nominatim Integration",
            description:
              "Provides keyboard-accessible location search and locality-first reverse geocoding without exposing street-level addresses.",
          },
          {
            title: "Strict Nullable Weather Normalization",
            description:
              "Throws if mandatory current conditions are missing while preserving null for optional UV, visibility, sunrise/sunset, and AQI fields.",
          },
          {
            title: "Versioned Offline Weather Cache",
            description:
              "Stores bundles under nimbus.weather.cache.v2.* and validates schemaVersion, lat/lon match, and JSON integrity before hydrating offline.",
          },
          {
            title: "Interactive Precipitation Radar",
            description:
              "Fetches RainViewer radar hosts, filters invalid frames, caps playback at 12 past frames, and respects reduced-motion preferences.",
          },
          {
            title: "Light & Dark Atmospheric Themes",
            description:
              "Supports system, light, and dark themes with responsive layouts across Today, Forecast, Locations, and Radar views.",
          },
        ],
      },
      {
        id: "nimbus-challenges",
        sectionNumber: "04",
        title: "Engineering Challenges & Decisions",
        type: "challenges-solutions",
        items: [
          {
            challenge: "MapLibre GL Web Worker Resolution in Next.js 16 Turbopack",
            solution:
              "Configured maplibregl.setWorkerUrl('/maplibre-gl-worker.mjs') during one-time map initialization so WebGL tile workers load reliably in Turbopack builds.",
            context: "src/components/radar/RadarView.tsx",
          },
          {
            challenge: "Stale Cache & Race Conditions on Rapid Location Switching",
            solution:
              "Propagated AbortSignal through React Query fetchers and enforced locationId + coordinate equality checks inside validateCachedWeatherEntry().",
            context: "src/lib/weather/cache.ts & useWeatherQueries.ts",
          },
          {
            challenge: "Misleading Zero Values When Provider Metrics Are Missing",
            solution:
              "Modeled optional metrics as nullable types in normalizeWeatherBundle() and rendered explicit unavailable states in the UI instead of 0 fallbacks.",
            context: "src/lib/weather/open-meteo.ts",
          },
        ],
      },
      {
        id: "nimbus-code",
        sectionNumber: "05",
        title: "Schema-Validated Location & Cache Integrity",
        type: "code-example",
        filename: "src/lib/weather/cache.ts",
        language: "typescript",
        code: `export function isValidSavedLocation(loc: unknown): loc is SavedLocation {
  if (!loc || typeof loc !== "object") return false;
  const candidate = loc as Partial<SavedLocation>;
  return (
    typeof candidate.id === "string" &&
    candidate.id.length > 0 &&
    typeof candidate.name === "string" &&
    candidate.name.length > 0 &&
    typeof candidate.lat === "number" &&
    typeof candidate.lon === "number" &&
    isValidCoordinates(candidate.lat, candidate.lon)
  );
}`,
        explanation:
          "Guards persisted state hydration against malformed JSON or out-of-range coordinates so corrupted storage entries are rejected safely without breaking the app.",
      },
      {
        id: "nimbus-results",
        sectionNumber: "06",
        title: "Verification & Honest Limitations",
        type: "results",
        bulletPoints: [
          "11/11 unit tests passing in tests/weather.test.ts (verifying empty first-visit state, corrupted JSON rejection, cache location validation, coordinate bounds, nullable metric normalization, US/European AQI distinction, reverse-geocode fallbacks, and 12-frame radar normalization).",
          "Built on Next.js 16.5.0, React 19.3.1, TypeScript, Tailwind CSS v4, @tanstack/react-query 5.108.5, maplibre-gl 6.21.0, and framer-motion 15.0.1.",
          "Honest limitations: Nominatim public-service rate limits apply; remote or ocean coordinates may not resolve locality names; weather/radar availability depends on Open-Meteo and RainViewer; geolocation requires explicit browser permission; interactive radar requires WebGL support.",
        ],
        takeaways: [
          "Treating missing weather observations as explicit nulls rather than zero fallbacks preserves user trust.",
          "Versioned storage keys and strict coordinate validation prevent silent cache poisoning across deployments.",
        ],
      },
    ],
  },
];

export interface HeroShowcaseProject {
  id: string;
  href: string;
  label: string;
  name: string;
  subtitle: string;
  description: string;
  techs: string[];
}

export const heroShowcaseProjects: HeroShowcaseProject[] = [
  {
    id: "hichandra",
    href: "/projects/hichandra",
    label: "INTERNSHIP · DIGIXITO MEDIA",
    name: "HiChandra",
    subtitle: "Home services platform",
    description:
      "Radius-based technician dispatch, dynamic itemized pricing, Socket.IO alerts, and RazorpayX payouts.",
    techs: ["NestJS", "Socket.IO", "TypeORM"],
  },
  {
    id: "poojawala",
    href: "/projects/poojawala",
    label: "INTERNSHIP · DIGIXITO MEDIA",
    name: "Poojawala",
    subtitle: "Backend engineering",
    description:
      "Multi-role RBAC, booking lifecycles, HMAC webhooks, PDFs, S3 KYC.",
    techs: ["NestJS", "PostgreSQL", "AWS S3"],
  },
];
