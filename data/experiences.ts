import { Experience } from '@/types'

/**
 * Source of truth: the CV (public/resume.pdf). The CV prints no job titles:
 * these are the ones the site already carried. Amira Holdings' title is a
 * placeholder (TODO: confirm).
 */
export const experiences: Experience[] = [
  {
    company: 'Glory Software Vietnam',
    role: 'Senior Software Engineer · Sub-team Lead',
    period: '03/2025 — 11/2026',
    note: 'Outsourcing for the Japanese market. UBIQULAR platform and internal AI tools.',
    points: [
      'UBIQULAR (distributed IoT & cash management): cut API response times by 30–50% — the slowest endpoint from 10s to 2–3s — through table partitioning, query optimization and indexing.',
      'Built a multi-project RAG knowledge assistant with hybrid retrieval (BM25, vector search, RRF, cross-encoder reranking), raising answer accuracy from 65% to 90%.',
      'Load-tested up to 10,000 simulated IoT devices with MQTT and JMeter; resolved database connection exhaustion and Kafka consumer lag with PgBouncer and horizontal consumer scaling.',
      'Built an AI incident investigation copilot: stateful LangGraph agents with MCP tool calling, RAG-backed root cause analysis, read-only tool permissions and human-in-the-loop approval.',
      'Cut average LLM input tokens by 35% with context compression and token budgeting; implemented Redis cache-aside, input validation and session isolation.',
      'Led a five-member engineering team: technical design, sprint estimation, task allocation and code reviews.',
    ],
    techStack: ['NestJS', 'Python', 'FastAPI', 'LangGraph', 'Kafka', 'PostgreSQL', 'MQTT', 'Redis', 'pgvector', 'Elasticsearch'],
  },
  {
    company: 'Airdata',
    role: 'Full-Stack Engineer',
    period: '07/2023 — 03/2025',
    note: 'Outsourcing for the Japanese market. Agency and retail airline ticketing.',
    points: [
      'Integrated 20+ airline SOAP APIs into an agency ticketing platform serving ~5,000 agencies and ~10,000 tickets daily.',
      'Introduced LangChain-based workflows for ticket data extraction, validation and aggregation, reducing manual processing time by 25%.',
      'Optimized backend services, reducing API latency by 20–30%, and implemented centralized authentication with Keycloak.',
      'Contributed to high-availability configurations for PostgreSQL, Redis and Kafka; co-built GitOps and CI/CD with GitLab, Harbor, Jenkins, Kubernetes and Argo CD.',
      'Built reusable WordPress plugins and Vue.js components for flight search, booking and ticket management, distributed to agency websites via AWS S3 and CloudFront.',
      'Led development activities, conducted code reviews and mentored junior engineers.',
    ],
    techStack: ['NestJS', 'PostgreSQL', 'Redis', 'LangChain', 'Keycloak', 'Kubernetes', 'SOAP', 'Vue.js', 'AWS', 'ELK'],
  },
  {
    company: 'AIARACORP',
    role: 'Full-Stack Engineer',
    period: '06/2023 — 02/2024',
    note: 'Outsourcing for the Korean market. TIMART auction platform.',
    points: [
      'Applied marker clustering and viewport-based fetching to cut redundant API requests by 60%; memoization and dynamic imports reduced initial load time by 30%.',
      'Integrated real-time chat and auction notifications with Agora and Firebase Cloud Messaging.',
      'Introduced AI-assisted automation scripts, reducing repetitive operational workload by 25%.',
    ],
    techStack: ['React', 'TypeScript', 'Redux', 'Agora', 'FCM', 'Docker', 'AWS ECR'],
  },
  {
    company: 's6k Labs',
    role: 'Full-Stack Engineer',
    period: '06/2022 — 06/2023',
    note: 'Blockchain consulting and solutions.',
    points: [
      'Built crypto payment microservices with RabbitMQ retries and dead-letter queues; Redis cache-aside reduced database queries by 45%.',
      'Optimized transaction history APIs from 1.5s to 400ms with composite indexes and cursor-based pagination.',
      'Prevented overselling with atomic inventory updates, Redis Lua scripts and expiring stock reservations; prevented duplicate payments with idempotency keys and webhook deduplication.',
      'Reduced order history API latency by 60% using EXPLAIN ANALYZE, composite indexes and cursor-based pagination.',
    ],
    techStack: ['NestJS', 'TypeScript', 'PostgreSQL', 'Redis', 'RabbitMQ', 'Elasticsearch', 'Web3.js'],
  },
  {
    company: 'Amira Holdings JSC',
    role: 'Software Engineer',
    period: '04/2021 — 06/2022',
    note: 'Outsourcing for the Japanese market. E-learning and recruitment platforms.',
    points: [
      'Implemented Japanese-language search with Elasticsearch Kuromoji, reducing search latency from 1.8s to 350ms.',
      'Resolved N+1 queries with eager loading and composite indexes, reducing API latency by 35%; automated 30+ Cypress tests, cutting regression testing time by 40%.',
      'Built timed assessments, automated scoring and Stripe payments for paid exams and courses.',
      'Simplified the job application workflow from five steps to three, improving application conversion by 15%.',
    ],
    techStack: ['Laravel', 'Vue.js', 'MySQL', 'Elasticsearch', 'Redis', 'Stripe', 'Cypress', 'Playwright'],
  },
]
