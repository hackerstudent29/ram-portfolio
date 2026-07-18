export type StorySection = { heading: string; body: string };

export type Project = {
  slug: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  highlightFeatures: string[];
  stack: string[];
  badges: string[];
  liveUrl: string;
  githubUrl: string;
  role?: string;
  timeline?: string;
  challenges?: string;
  story?: StorySection[];
  metrics?: { label: string; value: string }[];
  quote?: { text: string; attribution?: string };
};

export const projects: Project[] = [
  {
    slug: "lorin-rag",
    number: "01",
    title: "Lorin AI",
    tagline: "A retrieval-augmented assistant that finally makes college information legible.",
    description:
      "Lorin AI is a retrieval-augmented (RAG) assistant built for Mohamed Sathak A. J. College of Engineering & Architecture. It ingests the entire public knowledge surface of the institution — admissions, departments, placements, events — and returns precise, source-grounded answers to students, parents, and the administration, at a fraction of the cost of a naive LLM approach.",
    highlightFeatures: [
      "Hybrid retrieval — semantic embeddings fused with BM25 keyword search",
      "Cross-encoder re-ranking to isolate the most relevant chunks",
      "Sub-5K tokens per query — a >90% reduction from the earlier implementation",
      "Weekly analytics digest surfacing recurring gaps and confusion patterns",
      "Rate-limited, multi-tenant, and fully deployed on a zero-cost stack",
    ],
    features: [
      "Ingests 280+ pages across 23+ institutional sources via Anthropic + LlamaParse",
      "Chunking, embedding (OpenAI text-embedding-3-small) and vector storage in Pinecone",
      "Hybrid semantic + BM25 retrieval with re-ranking before generation",
      "Answer synthesis via Google Gemini 2.0 Flash with strict grounding",
      "Concurrent multi-user session handling with abuse-resistant rate limiting",
      "Insight pipeline: query telemetry aggregated into weekly reports for management",
    ],
    stack: [
      "Python", "FastAPI", "Pinecone", "OpenAI Embeddings", "Google Gemini 2.0 Flash",
      "Anthropic", "LlamaParse", "BM25", "Cross-Encoder Reranker", "Next.js",
      "TypeScript", "Tailwind CSS", "Vercel",
    ],
    badges: ["RAG", "LLM Ops", "Retrieval", "Analytics"],
    liveUrl: "https://lorin-msajce.vercel.app/",
    githubUrl: "https://github.com/hackerstudent29/MSAJCE-LORIN",
    role: "Sole engineer — data pipeline, retrieval architecture, evaluation, and analytics layer.",
    timeline: "2025 — 2026",
    challenges:
      "The predecessor bot was accurate but economically untenable, consuming 50K–100K tokens per query and collapsing under rate limits. The engineering challenge was to preserve fidelity while collapsing cost by an order of magnitude, and to make failure modes observable rather than silent.",
    metrics: [
      { label: "Tokens per query", value: "~5K" },
      { label: "Cost reduction", value: ">90%" },
      { label: "Indexed pages", value: "280+" },
      { label: "Sources scraped", value: "23+" },
    ],
    quote: {
      text: "Große Probleme entstehen selten durch fehlende Informationen, sondern durch fehlende Klarheit.",
      attribution: "Large problems rarely arise from missing information — they arise from missing clarity.",
    },
    story: [
      {
        heading: "The observation",
        body: "During admission season I watched a parent spend hours hunting for information that should have taken ten minutes. It was not an isolated incident — every year, thousands of students and families walk the same maze. The information exists; the interface to it does not. That gap became the premise for Lorin.",
      },
      {
        heading: "The predecessor",
        body: "The college already hosted an assistant called Sathak AI. On paper it was promising; in practice it returned nothing but rate-limit errors. When I dissected the implementation, the pattern was familiar: every query re-ingested almost the entire corpus. Answers were correct, but each response consumed 50–100K tokens. The system was accurate and unusable at the same time.",
      },
      {
        heading: "The pivot to RAG",
        body: "The correction was architectural, not cosmetic. Retrieval-augmented generation lets the model consult only the passages relevant to a question, rather than the full dataset. That single decision collapsed per-query cost by more than an order of magnitude and made the product viable to run on a zero-budget stack.",
      },
      {
        heading: "Four failed attempts",
        body: "The rebuild was not linear. Four iterations broke — chunking strategies that fragmented meaning, retrievers that surfaced irrelevant passages, prompts that hallucinated confidently. I stepped away, returned with a diagnostic mindset instead of a build-more mindset, and traced each failure to its root before advancing. The fifth attempt held.",
      },
      {
        heading: "How Lorin works",
        body: "Twenty-three institutional sources are scraped and parsed through Anthropic and LlamaParse, producing roughly 280 clean pages. Each is chunked, embedded with OpenAI text-embedding-3-small, and persisted in Pinecone. At query time, a hybrid retriever fuses dense semantic similarity with BM25 keyword matching. A cross-encoder re-ranks the shortlist, and only the top passages are forwarded to Gemini 2.0 Flash for answer synthesis — every response stays under ~5K tokens.",
      },
      {
        heading: "Beyond answers — institutional feedback",
        body: "A working assistant is one deliverable; a self-improving institution is another. I added an analytics layer that logs anonymised query patterns, flags recurring confusion, and compiles a weekly digest for the management. The bot no longer just answers questions — it tells the college which of its answers are missing.",
      },
      {
        heading: "Where it is going",
        body: "The next iteration targets 5,000+ pages without degradation, tiered retrieval for domain-scoped queries, and evaluation harnesses to catch regressions before they ship. Lorin is not finished. It is, however, in production — and it demonstrably helps people.",
      },
    ],
  },
  {
    slug: "zendrum-booking",
    number: "02",
    title: "ZenDrum Booking",
    tagline: "Enterprise-scale event booking, engineered end-to-end.",
    description:
      "A full-stack microservices-based event management and ticket booking platform delivering secure event registration, real-time seat booking, digital ticketing, and integrated online payments at enterprise scale.",
    highlightFeatures: [
      "Real-time seat reservation with live booking updates",
      "Dedicated payment microservice with Razorpay",
      "Interactive 3D venue map with React Three Fiber",
      "QR ticket generation, scanning and PDF export",
    ],
    features: [
      "Event discovery, booking and digital ticket management",
      "Real-time seat reservation with live booking updates",
      "Google OAuth + JWT authentication",
      "QR code generation, ticket scanning and PDF ticket export",
      "Interactive 3D venue map visualization",
      "Dedicated payment microservice with real-time transactions",
    ],
    stack: [
      "React", "Vite", "Java Spring Boot", "Node.js", "Express.js",
      "PostgreSQL", "Spring Security", "Spring Data JPA", "JWT",
      "WebSockets", "Socket.IO", "React Three Fiber", "Three.js",
      "MapLibre GL", "Tailwind CSS", "Radix UI", "Framer Motion",
      "Supabase", "Razorpay",
    ],
    badges: ["Microservices", "Real-time", "3D / WebGL", "Payments"],
    liveUrl: "https://zendrumbooking.vercel.app/",
    githubUrl: "https://github.com/hackerstudent29/Event-Management-System-main",
    role: "Full-stack engineer — architecture, backend services, real-time layer, and 3D venue interface.",
    timeline: "2025",
    challenges:
      "Coordinating a live-updating seat map across a Spring Boot core, a Node payment service, and a Socket.IO layer without racing on concurrent bookings. Solved with database-level locks on seat rows and idempotent payment webhooks.",
  },
  {
    slug: "listen-zenify",
    number: "03",
    title: "Listen Zenify",
    tagline: "A music platform with an audio engine that actually cares.",
    description:
      "A full-stack music streaming platform for web and mobile that combines AI-powered features, advanced audio processing, secure authentication, and creator-focused tools for an immersive music experience.",
    highlightFeatures: [
      "AI-powered music discovery and synchronized lyrics",
      "High-performance audio engine with gapless playback",
      "Dynamic UI personalization from album artwork",
      "Creator Studio for uploads, releases and analytics",
    ],
    features: [
      "AI-powered music discovery & synchronized lyrics",
      "High-performance audio engine with gapless playback & enhancements",
      "Dynamic UI personalization based on album artwork",
      "Creator Studio for uploads, release management & analytics",
      "Secure role-based authentication",
      "Cross-platform web + Flutter mobile support",
    ],
    stack: [
      "Next.js", "React", "TypeScript", "Fastify", "PostgreSQL",
      "Supabase", "Prisma", "Flutter", "Tailwind CSS", "Framer Motion",
      "Radix UI", "Zustand", "TanStack React Query", "Cloudinary",
      "Web Audio API", "JWT",
    ],
    badges: ["AI-Powered", "Audio Engine", "Cross-Platform"],
    liveUrl: "https://listenzenify.vercel.app/",
    githubUrl: "https://github.com/hackerstudent29/Zenify",
    role: "Lead engineer — audio pipeline, AI features, and creator studio.",
    timeline: "2025",
    challenges:
      "Delivering gapless playback with dynamic UI theming derived from artwork, while keeping the mobile Flutter client behaviourally identical to the web player.",
  },
  {
    slug: "ram-remix-hub",
    number: "04",
    title: "Ram Remix Hub",
    tagline: "3D-first media hub with a serious component system.",
    description:
      "A modern full-stack web platform featuring an interactive 3D experience, secure authentication, cloud media management, and a highly animated user interface.",
    highlightFeatures: [
      "Interactive 3D interface powered by Spline and Three.js",
      "Cloud-based media upload with Cloudinary",
      "NextAuth secure authentication",
      "Type-safe, scalable component architecture",
    ],
    features: [
      "Interactive 3D interface powered by Spline & Three.js",
      "Secure authentication and account management",
      "Cloud-based media upload/asset management",
      "Responsive UI with smooth animations",
      "Accessible, reusable component system",
      "Type-safe, scalable architecture",
    ],
    stack: [
      "Next.js", "React", "TypeScript", "Tailwind CSS", "Three.js",
      "Spline", "Framer Motion", "NextAuth", "Prisma", "PostgreSQL",
      "Cloudinary", "Radix UI",
    ],
    badges: ["3D / WebGL", "Auth", "Media"],
    liveUrl: "https://ram-remix-hub.vercel.app/",
    githubUrl: "https://github.com/RAMZENDRUM/Ram-Remix-Hub",
    role: "Full-stack engineer — 3D scene integration and component system.",
    timeline: "2024",
    challenges:
      "Keeping Spline scenes performant on mid-range devices while retaining the highly animated interface across the rest of the product.",
  },
  {
    slug: "zenturf",
    number: "05",
    title: "ZenTurf",
    tagline: "Book sports turfs on a map — edge-deployed, cleanly modelled.",
    description:
      "A modern full-stack sports venue booking platform that enables users to discover, explore, and reserve sports turfs through an interactive map-based experience with a scalable backend architecture.",
    highlightFeatures: [
      "Interactive Leaflet map-based venue discovery",
      "PostgreSQL functions and triggers for booking logic",
      "Cloudflare Workers edge deployment",
      "TanStack Start + shadcn/ui frontend",
    ],
    features: [
      "Sports venue discovery with interactive maps",
      "Venue booking & availability management",
      "Responsive modern UI",
      "RESTful backend APIs with PostgreSQL",
      "Database functions/triggers for business logic",
      "Cloud-native architecture with edge deployment",
    ],
    stack: [
      "React 19", "TanStack Start", "TypeScript", "Vite", "Tailwind CSS",
      "shadcn/ui", "Supabase", "PostgreSQL", "PL/pgSQL", "Leaflet",
      "Cloudflare Workers",
    ],
    badges: ["Maps", "Edge", "PL/pgSQL"],
    liveUrl: "https://zenturf.vercel.app/",
    githubUrl: "https://github.com/RAMZENDRUM/zenturf",
    role: "Full-stack engineer — data model, booking triggers, edge deployment.",
    timeline: "2025",
    challenges:
      "Pushing booking business rules into PL/pgSQL for correctness while keeping the client thin enough to run on Cloudflare Workers.",
  },
  {
    slug: "smart-hostel",
    number: "06",
    title: "Smart Hostel Management System",
    tagline: "Role-based hostel operations, from complaint to resolution.",
    description:
      "A full-stack hostel management platform that streamlines maintenance requests and hostel administration through a secure, role-based system for students, technicians, and wardens.",
    highlightFeatures: [
      "Role-based dashboards for Students, Technicians, Wardens",
      "Maintenance complaint tracking with floor plan visualization",
      "Analytics dashboard with interactive charts",
      "Row Level Security enforced at the database",
    ],
    features: [
      "Role-based dashboards (Student/Technician/Warden)",
      "Maintenance complaint submission, tracking & assignment",
      "Analytics dashboard with interactive charts",
      "Floor plan visualization with real-time complaint status",
      "Announcements, profile management, advanced search",
      "Row Level Security (RLS) on the database",
    ],
    stack: [
      "React", "TypeScript", "Vite", "Tailwind CSS", "Supabase",
      "PostgreSQL", "Recharts", "Lucide React", "date-fns",
    ],
    badges: ["RBAC", "RLS", "Analytics"],
    liveUrl: "https://smart-hostel-mocha.vercel.app/",
    githubUrl: "https://github.com/RAMZENDRUM/smart-hostel",
    role: "Full-stack engineer — RBAC model, RLS policies, dashboards.",
    timeline: "2024",
    challenges:
      "Encoding a three-role permission matrix directly into RLS so that no client bug could ever leak the wrong resident's data.",
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);
