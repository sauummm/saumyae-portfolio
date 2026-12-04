import type { Project } from '@/types';

/**
 * Disclosure posture per project (see plan / types/index.ts for the
 * ContentStatus / ConfidentialLevel mechanics):
 *
 * - sai-residency-website → status: ready,    confidential: public       (live site; source repo is private)
 * - outlet-loyalty-app  → status: ready,       confidential: confidential (client pilot — no client or program name, data or screenshots)
 * - offline-rag-chatbot   → status: ready,       confidential: sanitized    (hackathon chatbot — no event or sponsor details)
 * - ecommerce-microservices → status: ready,     confidential: public       (links pending from user)
 * - realtime-object-detection → status: ready,   confidential: public       (links pending from user)
 *
 * "ready" here describes the case-study *text* only — none of these
 * projects carries image assets (thumbnail/gallery were removed; no photos
 * anywhere on the site, per instruction).
 */
export const projects: Project[] = [
  {
    slug: 'sai-residency-website',
    title: 'Sai Residency — Real-Estate Township Website',
    tagline:
      'A production marketing site for a Haryana plotted-township developer — designed into code and shipped live.',
    summary:
      'Built and launched the client’s website end to end: data-driven township pages, an enquiry funnel, and automated deploys — a fast static Next.js site with no server to maintain.',
    role: 'Solo developer — built the site from the client’s design PDFs through to production deployment, using agentic AI coding tools throughout.',
    stack: ['Next.js', 'TypeScript', 'Agentic AI (Claude Code)', 'Tailwind CSS', 'Static Export', 'GitHub Actions'],
    status: 'ready',
    confidential: 'public',
    featured: true,
    timeframe: 'Oct 2026 · live',
    accentColor: 'amber',
    links: {
      demo: 'https://taleofkaran.com/',
    },
    overview:
      'Sai Residency is a developer of gated, RERA- and DDJAY-approved plotted townships across Karnal and Ambala in Haryana. I built and shipped their public website — homepage, about page, a page for every township, legal/approval pages, and an enquiry form — turning the client’s design PDFs into a responsive, production site.',
    problem:
      'The client had static design mockups and a growing portfolio of townships, each with its own status, location, amenities, and approvals. They needed a site that looked exactly like the approved design, made it easy to add or update a township without touching layout code, and captured buyer enquiries — without the cost and upkeep of running a backend.',
    approach:
      'I chose a Next.js static export with Tailwind CSS, so the whole site ships as plain HTML/CSS/JS to shared hosting. Every township lives in its own typed TypeScript data file, and a single shared component tree renders all of them — adding a new project is a data change, not a code change. The enquiry form posts to a third-party form endpoint, so leads arrive without any server of my own. GitHub Actions builds and uploads the site to the client’s host on every push, with a separate workflow that publishes a redesign branch to a /v2 preview path for client review. I built it with an agentic AI workflow (Claude Code): I set the architecture, design rules, and acceptance checks, delegated implementation, refactors, and deployment scripting to the agent, and reviewed and tested every change before it shipped.',
    architectureSteps: [
      'Design PDFs translated into a reusable, responsive component library (Next.js + Tailwind CSS).',
      'Per-township typed data files rendered through one shared page template.',
      'Enquiry form (project, budget, timeline, consent) posting to a hosted form endpoint — no backend.',
      'Static export deployed to the client’s hosting via GitHub Actions, with a /v2 preview channel for redesign reviews.',
      'Agentic AI development loop — agent-driven implementation with human review, builds, and visual checks at every step.',
    ],
    results:
      'Live in production at taleofkaran.com, presenting every current and upcoming Sai Residency township with a working enquiry funnel and WhatsApp contact — and a content model the client can extend one data file at a time.',
  },
  {
    slug: 'outlet-loyalty-app',
    title: 'Outlet Loyalty & Issue-Resolution App',
    tagline:
      'An Android app and backend that give a retail outlet network its scores, targets, and a chatbot for raising issues.',
    summary:
      'A role-based Android app (Expo + React Native) on a FastAPI and PostgreSQL backend: outlet health scores and targets refreshed daily from the client’s Excel files, and a chatbot that routes each issue to the right owner with a deadline and escalation.',
    role: 'Built the pilot end to end — backend, data loaders, chatbot, Android app, admin web view, and server deployment — directing agentic AI coding tools (Claude Code with specialised subagents) against a written technical spec, and reviewing and testing every change.',
    stack: ['React Native (Expo)', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Agentic AI (Claude Code)', 'SQLAlchemy', 'Python', 'openpyxl', 'Caddy'],
    status: 'ready',
    confidential: 'confidential',
    featured: true,
    timeframe: 'Nov 2026 – Present · client pilot',
    accentColor: 'blue',
    disclosureNote:
      'A client pilot under agreement. Architecture, role, and tech choices are discussable; the client’s name, program name, data, and app screenshots are not shown. Development used only sample or anonymised data.',
    overview:
      'A pilot Android app for a loyalty program serving a network of retail outlets and the field teams who serve them. Outlet owners, salesmen, merchandisers, area executives, and admins each sign in to see only the outlets mapped to them: outlet profiles, targets and achievement, a health score with its parameter breakdown, and an issue-resolution tab where a chatbot helps raise and track tickets.',
    problem:
      'The client’s outlet data lived in Excel workbooks — master data, daily targets, health-score sheets, and a routing matrix for who fixes what. Outlets had no single place to see how they were doing or to raise a problem and know who owned it and by when, and the business had no view of open, ageing, or overdue issues. It needed to be demonstrable within days, on pilot budget, without rebuilding the client’s scoring logic.',
    approach:
      'I wrote the technical design first — data model, role scoping, chatbot rules, and delivery stages — and used it as the single source of truth for agentic AI development, with separate subagents for backend, frontend, and chatbot work under my review. The FastAPI backend sends every read of outlets, scores, and tickets through one scoping layer, so a user can never see an outlet outside their mapping (forbidden resources return 404). Business rules — categories, routing, deadlines, escalation levels, health parameters and weightages — are loaded from the client’s own files, never hard-coded, and health scores are shown exactly as the client’s workbook computes them. The chatbot classifies free text by fuzzy matching against the client’s categories and known questions, falls back to an optional LLM (Claude, via the Anthropic API or Microsoft Foundry) restricted to existing categories, with personal details redacted before any call, offers only client-approved solutions, and otherwise raises a ticket routed to the mapped owner or a triage queue.',
    architectureSteps: [
      'Expo / React Native app (TypeScript, expo-router, TanStack Query) with API types generated from the backend’s OpenAPI schema.',
      'FastAPI + PostgreSQL backend with one server-side scoping layer for six user roles.',
      'Daily data refresh: Excel files validated, loaded, logged, and the refresh time shown in the app; admins upload files from the app.',
      'Chatbot ticketing: fuzzy matching first, an optional LLM classifier second, and routing, deadlines, and escalation from the client’s matrix.',
      'Admin dashboard and Excel report: tickets by status, owner, and section, plus ageing, overdue, and unassigned tickets.',
      'Hosted on a Linux server behind Caddy, with the same app also served in the browser.',
    ],
    results:
      'Delivered in stages as an installable Android APK plus a browser version on the pilot server, with client feedback folded in between builds. The pilot is in client review.',
  },
  {
    slug: 'offline-rag-chatbot',
    title: 'Chatbot for a Hackathon',
    tagline:
      'A fully offline, retrieval-augmented chatbot and the backend behind it — from vector store to generation.',
    summary:
      'Built the chatbot and the backend for a hackathon platform: recursive document ingestion, pgvector similarity search, and local LLM generation, with zero third-party API calls.',
    role: 'Built the RAG chatbot end to end (ingestion, embeddings, vector search, local generation) and the platform backend, using agentic AI coding tools to speed up the build; collaborated with the team on the frontend.',
    stack: ['Python', 'pgvector', 'RAG', 'Agentic AI', 'PostgreSQL', 'Embeddings', 'Local/Offline LLM Inference'],
    status: 'ready',
    confidential: 'sanitized',
    featured: true,
    timeframe: '2026 · Hackathon 2026',
    accentColor: 'emerald',
    disclosureNote:
      'Built for a hackathon in 2026. Architecture, role, and tech choices are freely discussable — but sponsor-provided documents and data are confidential and will never appear in a screenshot, recording, or shared code. Any demo assets shown here use synthetic/sanitized documents only.',
    overview:
      'A team platform built for a hackathon in 2026. Within a small team, I designed and built the platform’s chatbot — a retrieval-augmented assistant that lets users query a large corpus of domain documents entirely offline, with no data ever leaving the local environment — along with the backend that powers it. I also worked with teammates on the frontend.',
    problem:
      'Teams in regulated industries work with sensitive, often sponsor-owned documents that can’t be sent to a third-party AI API for search or summarization — yet teams still need fast, conversational access to what’s buried in those documents. The hackathon platform needed a chatbot that could answer questions grounded in a large, evolving document set without any external network calls, so sponsor data would never leave the environment it was ingested in.',
    approach:
      'I designed and built an offline RAG (Retrieval-Augmented Generation) pipeline end to end: documents are recursively read from a source directory, split into chunks, and embedded, with the resulting vectors stored in PostgreSQL via the pgvector extension. At query time, the user’s question is embedded with the same model, a similarity search retrieves the most relevant chunks from pgvector, and those chunks are passed as grounding context to a locally-hosted LLM for generation — no OpenAI/Anthropic/etc. API call at any point in the pipeline. That kept every sponsor document fully offline by construction, not by policy. To move at hackathon speed, I built both the chatbot and the platform’s website and backend with agentic AI coding tools — directing the agents on architecture and requirements, then reviewing and testing what they produced.',
    architectureSteps: [
      'Recursive document ingestion — walks a source directory tree and reads every supported document.',
      'Chunking — splits ingested text into overlapping, retrieval-sized passages.',
      'Embedding — encodes each chunk into a vector representation.',
      'Vector storage & similarity search — stores embeddings in PostgreSQL via the pgvector extension; retrieves the top-matching chunks by similarity at query time.',
      'Local/offline generation — feeds retrieved chunks as context to a locally-hosted LLM, with no third-party API calls at any stage.',
    ],
    results:
      'Full outcomes are still being finalized as the hackathon’s judging is ongoing. The core value proposition is already proven, though: a fully offline architecture means the chatbot can run entirely inside a sponsor’s own environment with zero data egress — non-negotiable for an audience handling regulated data.',
  },
  {
    slug: 'ecommerce-microservices',
    title: 'E-Commerce Platform with Microservices',
    tagline: 'A microservice-ready e-commerce backend and storefront.',
    summary:
      'RESTful Spring Boot backend with an optimized MySQL schema and a React storefront, structured so services can scale or split independently.',
    role: 'Solo developer.',
    stack: ['Spring Boot', 'React', 'MySQL', 'REST API'],
    status: 'ready',
    confidential: 'public',
    featured: true,
    timeframe: 'Apr 2025 – Present',
    accentColor: 'blue',
    overview:
      'A microservice-ready e-commerce platform built end to end — a RESTful Spring Boot backend, a responsive React storefront, and a MySQL data layer — structured so individual services can scale or be extracted independently as the system grows.',
    problem:
      'Most personal e-commerce projects hard-code a single monolithic backend that can’t demonstrate how a real storefront scales. The goal was something with an actual service-boundary story, not just a CRUD app with a shopping cart.',
    approach:
      'I implemented the backend as RESTful Spring Boot APIs, with the MySQL schema specifically reworked — indexes and query patterns — to cut response times by roughly 30%. The React frontend covers registration, login, and the core product browsing/purchase flows. The API layer is structured in independently deployable modules so it can decompose into separate microservices without a rewrite.',
    architectureSteps: [
      'Spring Boot REST API layer, structured for microservice decomposition',
      'MySQL data layer with optimized schema and indexing',
      'React frontend — auth, product catalog, and cart flows',
    ],
    results:
      'Achieved roughly 30% faster query response times through schema and indexing optimization, with complete registration-to-purchase user flows on the frontend.',
  },
  {
    slug: 'realtime-object-detection',
    title: 'Real-Time Human & Object Detection System',
    tagline: 'A real-time detection pipeline built on YOLOv8, tuned for accuracy and speed together.',
    summary:
      'A YOLOv8 + OpenCV detection pipeline reaching 92% mAP at 30 FPS, improved 10% further through fine-tuning.',
    role: 'Solo developer.',
    stack: ['YOLOv8', 'OpenCV', 'Python', 'Machine Learning'],
    status: 'ready',
    confidential: 'public',
    featured: false,
    timeframe: 'Jan 2025 – Present',
    accentColor: 'rose',
    overview:
      'A real-time detection pipeline built on YOLOv8 and OpenCV, tuned to balance accuracy and throughput for live video streams.',
    problem:
      'Off-the-shelf object detection demos often report accuracy without addressing real-time constraints — a model that’s accurate at 2 FPS isn’t usable for a live system. The goal was a pipeline that held up on both axes at once.',
    approach:
      'I built the detection pipeline around YOLOv8, with OpenCV handling video I/O and preprocessing, then iterated on model fine-tuning and preprocessing specifically to push accuracy up without sacrificing frame rate.',
    architectureSteps: [
      'Video capture & preprocessing via OpenCV',
      'YOLOv8 inference pipeline',
      'Model fine-tuning for accuracy',
      'Throughput optimization for real-time playback',
    ],
    results:
      'Reached 92% mAP accuracy at 30 FPS throughput, with a further 10% accuracy gain from fine-tuning and preprocessing improvements over the initial baseline.',
  },
];
