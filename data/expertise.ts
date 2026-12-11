import { ExpertiseArea } from '@/types'

export const expertiseAreas: ExpertiseArea[] = [
  {
    n: '01',
    icon: 'ai',
    title: 'AI Engineering',
    note: 'RAG pipelines, hybrid retrieval and stateful agents — measured with evaluation and tracing, not demos.',
    items: ['LLM Integration', 'RAG', 'LangChain', 'LangGraph', 'Hybrid Search', 'Reranking', 'AI Agents', 'LLM Evaluation'],
  },
  {
    n: '02',
    icon: 'backend',
    title: 'Backend',
    note: 'Service design in NestJS, FastAPI and Spring Boot, with query tuning and latency treated as part of the feature.',
    items: ['NestJS', 'FastAPI', 'Spring Boot', 'Laravel', 'TypeScript', 'Python', 'Go', 'Java', 'PHP', 'SQL'],
  },
  {
    n: '03',
    icon: 'frontend',
    title: 'Frontend',
    note: 'Typed React and Vue applications, with load time and API request count treated as budgets.',
    items: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'JavaScript'],
  },
  {
    n: '04',
    icon: 'data',
    title: 'Data & Messaging',
    note: 'Relational modelling, search and vector storage; queues and streams where the workload needs decoupling.',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'Elasticsearch', 'pgvector', 'Kafka', 'RabbitMQ', 'MQTT'],
  },
  {
    n: '05',
    icon: 'architecture',
    title: 'Architecture & DevOps',
    note: 'Microservices and event-driven systems built for high availability, shipped through GitOps pipelines.',
    items: [
      'System Design',
      'Microservices',
      'Event-Driven Architecture',
      'High Availability',
      'AWS',
      'Docker',
      'Kubernetes',
      'Terraform',
      'Jenkins',
      'Argo CD',
    ],
  },
  {
    n: '06',
    icon: 'testing',
    title: 'Testing & Observability',
    note: 'Load characteristics measured before release; production failures and LLM calls traced, not guessed at.',
    items: ['LangSmith', 'ELK Stack', 'JMeter', 'Cypress', 'Playwright', 'CI/CD'],
  },
]
