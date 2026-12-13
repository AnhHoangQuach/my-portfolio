import { Experience } from '@/types'

/**
 * Source of truth: the CV (public/resume.pdf) — same companies, projects,
 * links, technologies and bullets, in the same order. The CV prints no job
 * titles: these are the ones the site already carried. Amira Holdings' title
 * is a placeholder (TODO: confirm).
 */
export const experiences: Experience[] = [
  {
    company: 'Glory Software Vietnam',
    role: 'Senior Software Engineer · Sub-team Lead',
    period: '03/2025 — 11/2026',
    note: 'Outsourcing company for the Japanese market.',
    projects: [
      {
        name: 'UBIQULAR — Distributed IoT & Cash Management Platform',
        techStack: ['NestJS', 'PostgreSQL', 'Kafka', 'MQTT', 'Redis', 'RxJS', 'SFTP'],
        points: [
          'Improved API response times by 30–50%, reducing the slowest endpoint from 10s to 2–3s through table partitioning, query optimization and indexing.',
          'Load-tested up to 10,000 simulated IoT devices using MQTT and JMeter; resolved database connection exhaustion and Kafka consumer lag using PgBouncer and horizontal consumer scaling.',
          'Implemented Redis cache-aside and strengthened application security through input validation and session isolation.',
          'Led a five-member engineering team, overseeing technical design, sprint estimation, task allocation and code reviews.',
        ],
      },
      {
        name: 'Internal Knowledge Assistant',
        techStack: ['Python', 'FastAPI', 'LangChain', 'pgvector', 'Elasticsearch', 'Redis', 'Next.js', 'LangSmith', 'Docker'],
        points: [
          'Built a multi-project RAG assistant for 200–300 technical and business documents using recursive chunking, metadata extraction and batch embedding generation.',
          'Implemented hybrid retrieval using BM25, vector search, RRF and cross-encoder reranking, improving answer accuracy from 65% to 90%.',
          'Applied context compression and token budgeting, reducing average LLM input token consumption by 35%.',
        ],
      },
      {
        name: 'AI Incident Investigation Copilot',
        techStack: ['Python', 'FastAPI', 'LangGraph', 'MCP', 'Elasticsearch', 'Prometheus', 'Kubernetes', 'React'],
        points: [
          'Developed an AI-powered assistant for troubleshooting distributed systems using application logs, infrastructure metrics and operational runbooks.',
          'Implemented stateful agent workflows using LangGraph, MCP-based tool calling, conditional routing and parallel tool execution.',
          'Integrated RAG for evidence-based root cause analysis and remediation recommendations.',
          'Implemented read-only tool permissions, human-in-the-loop approval and agent execution tracing.',
        ],
      },
    ],
  },
  {
    company: 'Airdata',
    role: 'Full-Stack Engineer',
    period: '07/2023 — 03/2025',
    note: 'Outsourcing company for the Japanese market.',
    projects: [
      {
        name: 'Agency Ticket System',
        url: 'https://vemaybay.one',
        techStack: ['NestJS', 'PostgreSQL', 'Redis', 'SOAP', 'Keycloak', 'LangChain', 'Kubernetes'],
        points: [
          'Integrated 20+ airline SOAP APIs into a platform serving ~5,000 agencies and ~10,000 tickets daily.',
          'Integrated LangChain-based workflows for automated ticket data extraction, validation and aggregation, reducing manual processing time by 25%.',
          'Optimized backend services, reducing API latency by 20–30%, and implemented centralized authentication using Keycloak.',
          'Contributed to high-availability configurations for PostgreSQL, Redis and Kafka.',
          'Co-built GitOps and CI/CD infrastructure using GitLab, Harbor, Jenkins, Kubernetes and Argo CD.',
          'Led development activities, conducted code reviews and mentored junior engineers.',
        ],
      },
      {
        name: 'Retail Ticket System',
        url: 'https://retailer.airdata.vn',
        techStack: ['WordPress', 'Vue.js', 'Node.js', 'NestJS', 'AWS', 'ELK'],
        points: [
          'Developed reusable WordPress plugins and Vue.js components for flight search, booking and ticket management.',
          'Automated WordPress plugin distribution and synchronization across agency websites using AWS S3 and CloudFront.',
        ],
      },
    ],
  },
  {
    company: 'AIARACORP',
    role: 'Full-Stack Engineer',
    period: '06/2023 — 02/2024',
    note: 'Outsourcing company for the Korean market.',
    projects: [
      {
        name: 'TIMART',
        url: 'https://timart.co.kr',
        techStack: ['React', 'TypeScript', 'Redux', 'Agora', 'Firebase Cloud Messaging', 'Docker', 'AWS ECR'],
        points: [
          'Applied marker clustering and viewport-based fetching to reduce redundant API requests by 60%; used memoization and dynamic imports to cut initial load time by 30%.',
          'Integrated real-time chat and auction notifications using Agora and Firebase Cloud Messaging.',
          'Introduced AI-assisted automation scripts, reducing repetitive operational workload by 25%.',
        ],
      },
    ],
  },
  {
    company: 's6k Labs',
    role: 'Full-Stack Engineer',
    period: '06/2022 — 06/2023',
    note: 'Consulting and blockchain solutions.',
    projects: [
      {
        name: 'Crypto Payment Gateway & Merchant Dashboard',
        techStack: ['NestJS', 'TypeScript', 'PostgreSQL', 'Redis', 'RabbitMQ', 'Web3.js'],
        points: [
          'Built payment microservices with RabbitMQ retries and dead-letter queues; reduced database queries by 45% using Redis cache-aside.',
          'Optimized transaction history APIs from 1.5s to 400ms using composite indexes and cursor-based pagination.',
        ],
      },
      {
        name: 'E-Commerce & Order Management Platform',
        techStack: ['NestJS', 'TypeScript', 'PostgreSQL', 'Redis', 'RabbitMQ', 'Elasticsearch', 'Next.js', 'Docker', 'AWS'],
        points: [
          'Prevented overselling using atomic inventory updates, Redis Lua scripts and expiring stock reservations; prevented duplicate payments with idempotency keys and webhook deduplication.',
          'Reduced order history API latency by 60% using EXPLAIN ANALYZE, composite indexes and cursor-based pagination.',
        ],
      },
    ],
  },
  {
    company: 'Amira Holdings JSC',
    role: 'Software Engineer',
    period: '04/2021 — 06/2022',
    note: 'Outsourcing company for the Japanese market.',
    projects: [
      {
        name: 'Online Examination & Learning Platform',
        techStack: ['Laravel', 'Vue.js', 'MySQL', 'Stripe', 'Cypress'],
        points: [
          'Built timed assessments, automated scoring and Stripe payments for paid exams and courses.',
          'Resolved N+1 queries with Eloquent eager loading and composite indexes, reducing API latency by 35%; automated 30+ Cypress tests, cutting regression testing time by 40%.',
        ],
      },
      {
        name: 'Recruitment & Job Search Platform',
        techStack: ['Laravel', 'Vue.js', 'MySQL', 'Redis', 'Elasticsearch', 'Playwright'],
        points: [
          'Implemented Japanese-language search using Elasticsearch Kuromoji, reducing search latency from 1.8s to 350ms.',
          'Simplified the application workflow from five to three steps, improving application conversion by 15%.',
        ],
      },
    ],
  },
]
