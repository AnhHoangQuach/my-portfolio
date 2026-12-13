import { Project } from '@/types'

/**
 * Selected work, AI engineering first. Every figure comes from the CV
 * (public/resume.pdf); keep it that way.
 */
export const projects: Project[] = [
  {
    slug: 'internal-knowledge-assistant',
    tag: 'GLORY SOFTWARE · AI ENGINEERING',
    title: 'Internal Knowledge Assistant',
    meta: 'RAG · LangChain · pgvector · Elasticsearch',
    summary:
      'A multi-project RAG assistant over 200–300 technical and business documents: recursive chunking, metadata extraction and hybrid retrieval with BM25, vector search, RRF and cross-encoder reranking.',
    company: 'Glory Software Vietnam',
    role: 'Senior Software Engineer · Sub-team Lead',
    period: '03/2025 — 11/2026',
    problem:
      'Teams needed reliable answers from a few hundred technical and business documents spread across several projects, and plain vector search was not accurate enough.',
    solution:
      'Recursive chunking, metadata extraction and batch embedding generation; hybrid retrieval combining BM25 and vector search with reciprocal rank fusion and cross-encoder reranking; context compression and token budgeting before the LLM call, traced in LangSmith.',
    nodes: [
      { name: 'documents', sub: 'chunk · embed' },
      { name: 'retrieval', sub: 'BM25 + vector' },
      { name: 'rerank', sub: 'RRF · cross-encoder' },
      { name: 'LLM', sub: 'compressed context' },
    ],
    techStack: ['Python', 'FastAPI', 'LangChain', 'pgvector', 'Elasticsearch', 'Redis', 'Next.js', 'LangSmith', 'Docker'],
    impact: [
      { value: '65% → 90%', label: 'answer accuracy with hybrid retrieval and reranking' },
      { value: '−35%', label: 'average LLM input tokens' },
    ],
  },
  {
    slug: 'ai-incident-investigation-copilot',
    tag: 'GLORY SOFTWARE · AI AGENTS',
    title: 'AI Incident Investigation Copilot',
    meta: 'LangGraph · MCP · RAG · Kubernetes',
    summary:
      'An AI assistant for troubleshooting distributed systems from application logs, infrastructure metrics and runbooks — stateful LangGraph agents with MCP tool calling and RAG-backed root cause analysis.',
    company: 'Glory Software Vietnam',
    role: 'Senior Software Engineer · Sub-team Lead',
    period: '03/2025 — 11/2026',
    problem:
      'Investigating incidents in a distributed system meant correlating logs, metrics and runbooks by hand.',
    solution:
      'Stateful LangGraph workflows with MCP-based tool calling, conditional routing and parallel tool execution over Elasticsearch logs and Prometheus metrics; RAG over runbooks for evidence-based root cause analysis and remediation recommendations.',
    nodes: [
      { name: 'logs', sub: 'Elasticsearch' },
      { name: 'metrics', sub: 'Prometheus' },
      { name: 'agent', sub: 'LangGraph · MCP' },
      { name: 'runbooks', sub: 'RAG' },
      { name: 'engineer', sub: 'approval' },
    ],
    techStack: ['Python', 'FastAPI', 'LangGraph', 'MCP', 'Elasticsearch', 'Prometheus', 'Kubernetes', 'React'],
    impact: [
      { value: 'Parallel', label: 'MCP tool calls with conditional routing' },
      { value: 'Read-only', label: 'tools, human-in-the-loop approval and execution tracing' },
    ],
  },
  {
    slug: 'lingua-copilot',
    tag: 'PERSONAL PROJECT · REAL-TIME AI',
    title: 'Lingua Copilot',
    meta: 'Tauri 2 · Rust · FastAPI · Whisper',
    summary:
      'A cross-platform desktop assistant for multilingual meetings: real-time transcription, translation and context-aware response suggestions, with configurable AI providers and local conversation storage.',
    company: 'Personal project',
    role: 'Author',
    period: 'Personal project',
    problem: 'Following and replying in a multilingual meeting in real time.',
    solution:
      'A Tauri and React desktop overlay capturing audio, Silero VAD and Whisper for transcription, and an asynchronous pipeline over persistent WebSocket connections with streaming inference.',
    nodes: [
      { name: 'audio', sub: 'capture · VAD' },
      { name: 'Whisper', sub: 'transcribe' },
      { name: 'LLM', sub: 'translate · suggest' },
      { name: 'overlay', sub: 'Tauri · React' },
    ],
    techStack: ['Tauri 2', 'Rust', 'React', 'TypeScript', 'Python', 'FastAPI', 'Whisper', 'Silero VAD', 'WebSocket', 'LLM APIs'],
    impact: [{ value: '7.2s → 2.8s', label: 'P95 response latency' }],
    githubUrl: 'https://github.com/AnhHoangQuach/lingua-copilot/releases/tag/v0.0.1',
  },
  {
    slug: 'ubiqular-iot-cash-management',
    tag: 'GLORY SOFTWARE · DISTRIBUTED IOT',
    title: 'UBIQULAR',
    meta: 'NestJS · Kafka · MQTT · PostgreSQL',
    summary:
      'A distributed IoT and cash management platform: MQTT device telemetry into Kafka, NestJS services on PostgreSQL and Redis — tuned, load-tested and secured for production.',
    company: 'Glory Software Vietnam',
    role: 'Senior Software Engineer · Sub-team Lead',
    period: '03/2025 — 11/2026',
    problem:
      'Device telemetry at fleet scale, behind APIs whose slowest endpoint took 10 seconds to respond.',
    solution:
      'Table partitioning, query optimization and indexing on the read paths; PgBouncer and horizontal Kafka consumer scaling after load tests with 10,000 simulated devices; Redis cache-aside, input validation and session isolation.',
    nodes: [
      { name: 'devices', sub: 'MQTT' },
      { name: 'broker', sub: 'Kafka' },
      { name: 'services', sub: 'NestJS' },
      { name: 'postgres', sub: 'PgBouncer' },
    ],
    techStack: ['NestJS', 'PostgreSQL', 'Kafka', 'MQTT', 'Redis', 'RxJS', 'SFTP', 'JMeter'],
    impact: [
      { value: '10s → 2–3s', label: 'slowest endpoint (30–50% faster APIs overall)' },
      { value: '10,000', label: 'simulated IoT devices in load tests' },
    ],
  },
  {
    slug: 'agency-ticket-system',
    tag: 'AIRDATA · AIRLINE TICKETING',
    title: 'Agency Ticket System',
    meta: 'NestJS · SOAP · Keycloak · LangChain',
    summary:
      'An airline ticketing platform integrating 20+ airline SOAP APIs, with Keycloak-based centralized authentication and LangChain workflows for ticket data extraction and validation.',
    company: 'Airdata',
    role: 'Full-Stack Engineer',
    period: '07/2023 — 03/2025',
    problem: 'Thousands of agencies issuing tickets daily across more than twenty airline SOAP integrations.',
    solution:
      'NestJS services wrapping the airline SOAP APIs, Keycloak for centralized authentication, high-availability PostgreSQL, Redis and Kafka, GitOps delivery on Kubernetes with Argo CD, and LangChain workflows for ticket data extraction, validation and aggregation.',
    nodes: [
      { name: 'agencies', sub: '~5,000' },
      { name: 'keycloak', sub: 'authn / authz' },
      { name: 'services', sub: 'NestJS' },
      { name: 'airlines', sub: '20+ SOAP APIs' },
    ],
    techStack: ['NestJS', 'PostgreSQL', 'Redis', 'SOAP', 'Keycloak', 'LangChain', 'Kubernetes'],
    impact: [
      { value: '~10,000', label: 'tickets daily for ~5,000 agencies' },
      { value: '−25%', label: 'manual ticket processing time' },
    ],
    liveUrl: 'https://vemaybay.one',
  },
  {
    slug: 'retail-ticket-system',
    tag: 'AIRDATA · AIRLINE TICKETING',
    title: 'Retail Ticket System',
    meta: 'WordPress · Vue.js · NestJS · AWS',
    summary:
      'Reusable WordPress plugins and Vue.js components for flight search, booking and ticket management, distributed and kept in sync across agency websites through AWS S3 and CloudFront.',
    company: 'Airdata',
    role: 'Full-Stack Engineer',
    period: '07/2023 — 03/2025',
    problem: 'Many agency websites each needing the same flight search, booking and ticketing features, kept up to date.',
    solution:
      'Reusable WordPress plugins and Vue.js components backed by Node.js and NestJS services, with plugin distribution and synchronization automated through AWS S3 and CloudFront, and logs in ELK.',
    nodes: [
      { name: 'plugins', sub: 'WordPress · Vue.js' },
      { name: 'distribution', sub: 'S3 · CloudFront' },
      { name: 'agency sites', sub: 'synced' },
    ],
    techStack: ['WordPress', 'Vue.js', 'Node.js', 'NestJS', 'AWS', 'ELK'],
    impact: [
      { value: 'Reusable', label: 'plugins and components for search, booking and ticketing' },
      { value: 'Automated', label: 'distribution and sync across agency websites' },
    ],
    liveUrl: 'https://retailer.airdata.vn',
  },
  {
    slug: 'timart-auction-platform',
    tag: 'AIARACORP · KOREAN MARKET',
    title: 'TIMART',
    meta: 'React · TypeScript · Redux · Agora',
    summary:
      'A map-driven auction platform for the Korean market, with real-time chat and auction notifications through Agora and Firebase Cloud Messaging.',
    company: 'AIARACORP',
    role: 'Full-Stack Engineer',
    period: '06/2023 — 02/2024',
    problem: 'A map-heavy auction interface sending redundant API requests and loading slowly.',
    solution:
      'Marker clustering and viewport-based fetching, memoization and dynamic imports; Agora and FCM for real-time chat and notifications; images shipped through Docker and AWS ECR.',
    nodes: [
      { name: 'map', sub: 'clustering' },
      { name: 'auction', sub: 'React · Redux' },
      { name: 'realtime', sub: 'Agora · FCM' },
    ],
    techStack: ['React', 'TypeScript', 'Redux', 'Agora', 'Firebase Cloud Messaging', 'Docker', 'AWS ECR'],
    impact: [
      { value: '−60%', label: 'redundant API requests' },
      { value: '−30%', label: 'initial load time' },
    ],
    liveUrl: 'https://timart.co.kr',
  },
]

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}

/** Sibling projects, for the "related work" strip on a project page. */
export function getRelatedProjects(slug: string) {
  return projects.filter((project) => project.slug !== slug)
}
