import { profile, resume } from '@content/profile/profile'
import { socialLinks } from '@content/profile/social-links'

export type BuildingId =
  | 'campus'
  | 'identity'
  | 'interface'
  | 'services'
  | 'projects'
  | 'datacenter'
  | 'fundamentals'

export interface BuildingMeta {
  id: BuildingId
  code: string
  name: string
  shortName: string
  subtitle: string
  position: [number, number, number]
  cameraPos: [number, number, number]
  cameraTarget: [number, number, number]
  accent: string
  description: string
}

export const BUILDINGS: BuildingMeta[] = [
  {
    id: 'identity',
    code: '01',
    name: 'Main Identity Building',
    shortName: 'Identity',
    subtitle: 'Central Command & Architectural Spire',
    position: [0, 0, 0],
    cameraPos: [7.5, 6.8, 9.5],
    cameraTarget: [0, 2.4, 0],
    accent: '#ff7139',
    description: `${profile.name} — ${profile.title}. ${profile.currentRole} at ${profile.employer}.`,
  },
  {
    id: 'interface',
    code: '02',
    name: 'Technology & Interface Foundation',
    shortName: 'Interface',
    subtitle: 'Frontend Systems & UI Architecture',
    position: [-12, 0, -5],
    cameraPos: [-12, 5.2, 4.2],
    cameraTarget: [-12, 1.8, -5],
    accent: '#67c8e8',
    description: 'Accessible, responsive web interfaces engineered with React, Next.js, TypeScript, and Tailwind CSS.',
  },
  {
    id: 'services',
    code: '03',
    name: 'Services Architecture',
    shortName: 'Services',
    subtitle: 'Server Infrastructure & Patch Bay',
    position: [12, 0, -5],
    cameraPos: [12, 5.2, 4.8],
    cameraTarget: [12, 1.8, -5],
    accent: '#ff7139',
    description: 'Modular NestJS & Node.js services, REST APIs, real-time sockets, queues, and AI agent pipelines. Click cables to plug or unplug services.',
  },
  {
    id: 'projects',
    code: '04',
    name: 'Project Gallery',
    shortName: 'Projects',
    subtitle: 'Production & Independent Exhibits',
    position: [-12, 0, 7],
    cameraPos: [-12, 5.6, 16.5],
    cameraTarget: [-12, 1.6, 7],
    accent: '#b9c46a',
    description: 'Independent products and company contributions. Select an exhibit to explore its product overview and my role.',
  },
  {
    id: 'datacenter',
    code: '05',
    name: 'Database & Data Center',
    shortName: 'Data Center',
    subtitle: 'Storage Clusters & Event Streams',
    position: [12, 0, 7],
    cameraPos: [12, 5.6, 16.5],
    cameraTarget: [12, 1.7, 7],
    accent: '#5fb8ae',
    description: 'Transactional, analytical, caching, messaging, and containerized infrastructure working in concert.',
  },
  {
    id: 'fundamentals',
    code: '06',
    name: 'Interaction & Engineering Fundamentals',
    shortName: 'Fundamentals',
    subtitle: 'Core Architectural Principles',
    position: [0, 0, 14],
    cameraPos: [0, 5.5, 23.5],
    cameraTarget: [0, 2.0, 14],
    accent: '#ffac72',
    description: 'Interactive mechanisms demonstrating system design, failure boundaries, caching, security, and distributed workflows.',
  },
]

export const CAMPUS_CAMERA = {
  position: [0, 22, 32] as [number, number, number],
  target: [0, 1.2, 3] as [number, number, number],
}

export interface SocialMonument {
  id: 'linkedin' | 'github' | 'email' | 'resume'
  label: string
  sublabel: string
  href: string
  external: boolean
  color: string
  position: [number, number, number]
}

export const SOCIAL_MONUMENTS: SocialMonument[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    sublabel: socialLinks.linkedin.handle,
    href: socialLinks.linkedin.href,
    external: true,
    color: '#0a66c2',
    position: [-3.4, 0.9, 2.6],
  },
  {
    id: 'github',
    label: 'GitHub',
    sublabel: socialLinks.github.handle,
    href: socialLinks.github.href,
    external: true,
    color: '#e6edf3',
    position: [3.4, 0.9, 2.6],
  },
  {
    id: 'email',
    label: 'Email',
    sublabel: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
    color: '#ff7139',
    position: [-3.4, 0.9, -2.6],
  },
  {
    id: 'resume',
    label: 'Resume',
    sublabel: 'PDF Dossier',
    href: resume.file,
    external: true,
    color: '#67c8e8',
    position: [3.4, 0.9, -2.6],
  },
]

export interface InterfaceTech {
  id: string
  name: string
  role: string
  color: string
  architectureNote: string
  usedIn: string[]
}

export const INTERFACE_TECHS: InterfaceTech[] = [
  {
    id: 'nextjs',
    name: 'Next.js',
    role: 'App Router & Static/SSR Shell',
    color: '#f5f5f2',
    architectureNote: 'Structures routes, metadata, and server-to-client data boundaries—used in Product Data Explorer and this portfolio.',
    usedIn: ['Product Data Explorer', 'Portfolio Architecture'],
  },
  {
    id: 'react',
    name: 'React.js',
    role: 'Component & State Composition',
    color: '#61dafb',
    architectureNote: 'Drives interactive UI state, real-time Socket.IO room views, and multi-role dashboards across TunePal, Mino, Cyber-AI.',
    usedIn: ['TunePal', 'Mino', 'Cyber-AI', 'Product Data Explorer'],
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    role: 'Shared Contracts & Type Safety',
    color: '#3178c6',
    architectureNote: 'Types application logic, component props and API inputs across my independent projects.',
    usedIn: ['Product Data Explorer', 'MomosApp'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    role: 'ES6+ Runtime & Browser Logic',
    color: '#f7df1e',
    architectureNote: 'Powers Express microservices, real-time browser audio/webcam workflows in TunePal, and storefront interactions in Mino.',
    usedIn: ['TunePal', 'Mino', 'Cyber-AI'],
  },
  {
    id: 'html',
    name: 'HTML',
    role: 'Semantic Document Foundation',
    color: '#e34f26',
    architectureNote: 'Provides accessible landmark structure, keyboard navigation, and semantic form controls beneath every web interface.',
    usedIn: ['All Web Applications'],
  },
  {
    id: 'css',
    name: 'CSS',
    role: 'Design Tokens & Motion',
    color: '#264de4',
    architectureNote: 'Delivers custom property themes, responsive grid/clamp typography, and hardware-accelerated transitions.',
    usedIn: ['All Web Applications'],
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    role: 'Tokenized Utility Styling',
    color: '#38bdf8',
    architectureNote: 'Scales consistent spacing, dark/light surfaces, and responsive layouts from shared tokens in TunePal, Product Data Explorer.',
    usedIn: ['TunePal', 'Product Data Explorer'],
  },
]

export interface BackendServiceNode {
  id: string
  name: string
  category: string
  port: string
  color: string
  description: string
  proof: string
}

export const BACKEND_SERVICES: BackendServiceNode[] = [
  {
    id: 'rest-api',
    name: 'REST API Development',
    category: 'Core Interface',
    port: 'PORT 3001',
    color: '#ff7139',
    description: 'Resource-oriented REST endpoints with Zod input validation, pagination, and clear ownership boundaries.',
    proof: 'API features across TunePal, Mino and Product Data Explorer.',
  },
  {
    id: 'backend-eng',
    name: 'Backend Engineering',
    category: 'Service Modules',
    port: 'PORT 3002',
    color: '#ffac72',
    description: 'Modular NestJS, FeathersJS, and Express services structured around domain responsibilities and failure boundaries.',
    proof: 'Backend feature development across TunePal, Mino and Cyber-AI.',
  },
  {
    id: 'auth-rbac',
    name: 'Authentication & Authorization',
    category: 'Security Layer',
    port: 'PORT 3003',
    color: '#67c8e8',
    description: 'JWT, OAuth 2.0 + PKCE, HTTP-only cookies, WebSocket auth, and organization-scoped RBAC enforced in services and DB.',
    proof: 'Role-based buyer/seller access in Mino and OAuth in TunePal.',
  },
  {
    id: 'payments',
    name: 'Payment Gateway Integration',
    category: 'Commerce',
    port: 'PORT 3004',
    color: '#b9c46a',
    description: 'Idempotent checkout flows, order verification, and webhook reconciliation with Razorpay.',
    proof: 'Integrated Razorpay payment workflows and order lifecycle state transitions.',
  },
  {
    id: 'microservices',
    name: 'Microservices Architecture',
    category: 'Distributed Core',
    port: 'PORT 3005',
    color: '#5fb8ae',
    description: 'Services split by bounded context—auth, catalog, orders, analytics, notifications—communicating via HTTP and AMQP.',
    proof: '7-service Mino marketplace and 4-service TunePal platform.',
  },
  {
    id: 'realtime',
    name: 'Real-Time Systems',
    category: 'WebSockets',
    port: 'PORT 3006',
    color: '#61dafb',
    description: 'Persistent bidirectional Socket.IO rooms, presence tracking, live order updates, and Redis Pub/Sub synchronization.',
    proof: 'Synchronized music listening rooms in TunePal, live order tracking in Mino, and chat in Cyber-AI.',
  },
  {
    id: 'background-jobs',
    name: 'Background Job Processing',
    category: 'Async Workers',
    port: 'PORT 3007',
    color: '#d9543a',
    description: 'Offloading slow broadcasts, retries, and reconciliation to BullMQ + Redis workers outside the request path.',
    proof: 'Background processing in my independent projects and generic engineering examples.',
  },
  {
    id: 'third-party',
    name: 'Third-Party API Integration',
    category: 'External Connectors',
    port: 'PORT 3008',
    color: '#c98a5b',
    description: 'Reliable integration with Firebase Cloud Messaging, ImageKit CDN, OAuth providers, and external data sources.',
    proof: 'CDN and OAuth integrations across my independent full-stack applications.',
  },
  {
    id: 'ai-llm',
    name: 'AI / LLM Integration',
    category: 'Agentic Systems',
    port: 'PORT 3009',
    color: '#a78bfa',
    description: 'LangGraph tool-calling loops, structured LLM outputs, MCP tools, and Pinecone RAG with caller-scoped identity.',
    proof: 'TunePal 5-tool LangGraph agent, Mino shopping buddy, and Cyber-AI vector memory.',
  },
  {
    id: 'cloud-infra',
    name: 'Cloud Infrastructure',
    category: 'Deployment & Ops',
    port: 'PORT 3010',
    color: '#94a3b8',
    description: 'Containerized Docker deployments, Nginx reverse proxies, AWS EC2 & S3 storage, and GitHub Actions CI/CD.',
    proof: 'Cyber-AI on AWS EC2 with Nginx and automated CI pipelines.',
  },
]

export interface DataCenterNode {
  id: string
  name: string
  kind: string
  color: string
  clusterType: 'document' | 'relational' | 'cache' | 'analytics' | 'broker' | 'queue' | 'container' | 'cloud'
  description: string
  usedIn: string
}

export const DATACENTER_NODES: DataCenterNode[] = [
  {
    id: 'mongodb',
    name: 'MongoDB',
    kind: 'Document Store',
    color: '#47a248',
    clusterType: 'document',
    description: 'Flexible document storage with Mongoose schemas and isolated databases per microservice or tenant.',
    usedIn: 'TunePal, Mino, Cyber-AI',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    kind: 'Relational + RLS',
    color: '#336791',
    clusterType: 'relational',
    description: 'Strict relational integrity, Prisma typed upserts, row-level security (RLS), and database-trigger audit logs.',
    usedIn: 'Product Data Explorer',
  },
  {
    id: 'redis',
    name: 'Redis',
    kind: 'In-Memory Cache & Pub/Sub',
    color: '#dc382d',
    clusterType: 'cache',
    description: 'Sub-millisecond lookups, BullMQ job backing store, and Pub/Sub channels for real-time state.',
    usedIn: 'Mino',
  },
  {
    id: 'clickhouse',
    name: 'ClickHouse',
    kind: 'Columnar Analytics',
    color: '#ffcc01',
    clusterType: 'analytics',
    description: 'High-speed analytical queries isolated from transactional traffic so heavy reporting never slows live users.',
    usedIn: 'General analytics expertise',
  },
  {
    id: 'rabbitmq',
    name: 'RabbitMQ',
    kind: 'AMQP Message Broker',
    color: '#ff6600',
    clusterType: 'broker',
    description: 'Durable event queues with explicit acknowledgements connecting independent services across failure boundaries.',
    usedIn: 'TunePal, Mino',
  },
  {
    id: 'bullmq',
    name: 'BullMQ',
    kind: 'Distributed Job Queue',
    color: '#e11d48',
    clusterType: 'queue',
    description: 'Batched background job processing, retries, and rate-controlled workers backed by Redis.',
    usedIn: 'General background-job examples',
  },
  {
    id: 'docker',
    name: 'Docker',
    kind: 'Containerization',
    color: '#2496ed',
    clusterType: 'container',
    description: 'Repeatable multi-container environments with Docker Compose and production parity across services.',
    usedIn: 'TunePal, Mino, Cyber-AI',
  },
  {
    id: 'aws',
    name: 'AWS (EC2 & S3)',
    kind: 'Cloud Compute & Object Storage',
    color: '#ff9900',
    clusterType: 'cloud',
    description: 'EC2 virtual instances behind Nginx for live services and S3 buckets for durable file and media storage.',
    usedIn: 'Cyber-AI (EC2)',
  },
]

export interface FundamentalConcept {
  id: string
  name: string
  color: string
  summary: string
  mechanism: string
}

export const FUNDAMENTAL_CONCEPTS: FundamentalConcept[] = [
  {
    id: 'system-design',
    name: 'System Design',
    color: '#ff7139',
    summary: 'Start from the failure mode: define service boundaries, contracts, and fallback behavior before picking tools.',
    mechanism: 'Splits incoming load across dedicated API, worker, and storage tiers.',
  },
  {
    id: 'database-design',
    name: 'Database Design',
    color: '#5fb8ae',
    summary: 'Match storage to access patterns—relational constraints for integrity, document stores for flexibility, columnar for analytics.',
    mechanism: 'Separates OLTP writes from ClickHouse OLAP scans.',
  },
  {
    id: 'api-architecture',
    name: 'API Architecture',
    color: '#67c8e8',
    summary: 'Validate inputs at the edge with Zod, enforce idempotency, and keep responses predictable.',
    mechanism: 'Routes validated requests through modular NestJS controllers.',
  },
  {
    id: 'data-structures',
    name: 'Data Structures',
    color: '#b9c46a',
    summary: 'Model trees, graphs, queues, and indexed maps cleanly for fast lookups and deterministic state transitions.',
    mechanism: 'Executes O(1) hash lookups and ordered queue dispatches.',
  },
  {
    id: 'scalability',
    name: 'Scalability',
    color: '#ffac72',
    summary: 'Decouple heavy work from request threads so services scale horizontally without blocking users.',
    mechanism: 'Fans out batched workloads across parallel worker nodes.',
  },
  {
    id: 'performance',
    name: 'Performance Optimization',
    color: '#38bdf8',
    summary: 'Eliminate N+1 queries, offload analytics, and keep client bundles and 3D render loops lean.',
    mechanism: 'Streams indexed payloads with minimal main-thread contention.',
  },
  {
    id: 'security',
    name: 'Security',
    color: '#ef4444',
    summary: 'Put access rules where they cannot be skipped—RBAC and RLS in services and databases, never just hidden UI.',
    mechanism: 'Verifies session identity and tenant scope at every gate.',
  },
  {
    id: 'caching',
    name: 'Caching Strategies',
    color: '#dc382d',
    summary: 'Use Redis for hot reads and explicit invalidation paths so stale data never leaks across tenants.',
    mechanism: 'Serves cache hits immediately while warming cold paths asynchronously.',
  },
  {
    id: 'event-driven',
    name: 'Event-Driven Architecture',
    color: '#ff6600',
    summary: 'Publish durable domain events over RabbitMQ so producers stay decoupled from downstream consumers.',
    mechanism: 'Dispatches events through exchanges with consumer acknowledgements.',
  },
  {
    id: 'distributed-systems',
    name: 'Distributed Systems',
    color: '#a78bfa',
    summary: 'Design for retries, duplicate deliveries, and partial outages using idempotent consumers and reconciliation.',
    mechanism: 'Maintains consensus and safe retries across independent nodes.',
  },
]

