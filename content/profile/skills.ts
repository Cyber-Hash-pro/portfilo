export interface Skill {
  name: string
  use: string
  projects: string[]
  /** Set when the technology was used in the Creuto Cloud role. */
  work?: boolean
}

export interface SkillGroup {
  name: string
  skills: Skill[]
}

export const skillGroups: SkillGroup[] = [
  {
    name: 'Languages',
    skills: [
      { name: 'TypeScript', use: 'Typed services, shared contracts and interfaces.', projects: ['edverise', 'make-my-look', 'upfynd', 'mandideals', 'divik', 'skribe', 'brabima', 'creuto-sales-crm', 'product-data-explorer', 'momos-app'], work: true },
      { name: 'JavaScript', use: 'ES6+ across Node.js services and React applications.', projects: ['cyber-ai', 'tunepal', 'mino', 'discord-bot', 'linux-os', 'cynthia-ugwu'] },
    ],
  },
  {
    name: 'Frontend',
    skills: [
      { name: 'React', use: 'Responsive, component-driven web interfaces.', projects: ['cyber-ai', 'tunepal', 'mino', 'edverise', 'upfynd', 'skribe', 'product-data-explorer', 'linux-os'] },
      { name: 'Next.js', use: 'App Router frontends.', projects: ['edverise', 'upfynd', 'skribe', 'product-data-explorer'] },
      { name: 'React Native', use: 'A mobile app with customer and admin flows.', projects: ['momos-app'] },
      { name: 'Redux Toolkit', use: 'Shared client state for the listener and artist apps.', projects: ['tunepal'] },
      { name: 'Tailwind CSS', use: 'Responsive styling from shared tokens.', projects: ['tunepal', 'product-data-explorer', 'linux-os'] },
      { name: 'Vite', use: 'Frontend development and production builds.', projects: ['linux-os'] },
      { name: 'Progressive Web Apps (PWA)', use: 'Installable, resilient web application experiences.', projects: [] },
      { name: 'Responsive UI development', use: 'Interfaces that adapt to mobile and desktop workflows.', projects: [] },
    ],
  },
  {
    name: 'Backend',
    skills: [
      { name: 'Node.js', use: 'The runtime behind most of my services.', projects: ['cyber-ai', 'tunepal', 'mino', 'edverise', 'make-my-look', 'upfynd', 'mandideals', 'divik', 'skribe', 'brabima', 'creuto-sales-crm', 'product-data-explorer', 'discord-bot'], work: true },
      { name: 'NestJS', use: 'Modular APIs with clear service boundaries.', projects: ['edverise', 'upfynd', 'mandideals', 'divik', 'skribe', 'creuto-sales-crm', 'product-data-explorer'], work: true },
      { name: 'Express', use: 'Small, focused HTTP services.', projects: ['cyber-ai', 'tunepal', 'mino', 'discord-bot'] },
      { name: 'Socket.IO', use: 'Synchronized rooms, presence and live chat.', projects: ['cyber-ai', 'tunepal', 'mino'] },
      { name: 'FeathersJS', use: 'Service-oriented CRM modules.', projects: ['make-my-look', 'brabima', 'creuto-sales-crm'], work: true },
      { name: 'REST API design', use: 'Resource-oriented APIs with validated inputs and clear ownership.', projects: [] },
      { name: 'API integrations', use: 'Connecting application services with external APIs.', projects: [] },
      { name: 'WebSockets', use: 'Persistent, bidirectional application communication.', projects: [] },
    ],
  },
  {
    name: 'Data and search',
    skills: [
      { name: 'MongoDB', use: 'Document storage for services and tenants.', projects: ['cyber-ai', 'tunepal', 'mino', 'edverise', 'make-my-look', 'upfynd', 'mandideals', 'divik', 'skribe', 'brabima', 'creuto-sales-crm'], work: true },
      { name: 'Mongoose', use: 'Schema-driven modeling for MongoDB applications.', projects: [] },
      { name: 'PostgreSQL', use: 'Relational models, constraints and row-level security.', projects: ['product-data-explorer'] },
      { name: 'Prisma', use: 'Typed queries, upserts and aggregates.', projects: ['product-data-explorer'] },
      { name: 'ClickHouse', use: 'Analytics queries separated from live traffic.', projects: ['edverise'], work: true },
      { name: 'Redis', use: 'Backing store for queues and fast lookups.', projects: ['mino', 'make-my-look', 'divik', 'brabima', 'creuto-sales-crm'], work: true },
      { name: 'Redis Pub/Sub', use: 'Publish and subscribe messaging for real-time updates.', projects: [] },
      { name: 'Typesense', use: 'Search infrastructure for fast, typo-tolerant discovery.', projects: ['upfynd'] },
    ],
  },
  {
    name: 'AI and generative AI',
    skills: [
      { name: 'LangGraph', use: 'An agent loop with explicit tool routing.', projects: ['tunepal'] },
      { name: 'LangChain', use: 'Typed tools and model adapters.', projects: ['tunepal', 'mino', 'divik'] },
      { name: 'Google Gemini', use: 'Audio mood detection, chat and shopping assistance.', projects: ['cyber-ai', 'tunepal', 'mino', 'discord-bot'] },
      { name: 'LangSmith', use: 'Tracing and evaluation workflows for LLM applications.', projects: [] },
      { name: 'OpenAI APIs', use: 'Model APIs for generative application features.', projects: [] },
      { name: 'Prompt engineering', use: 'Task-specific instructions and constraints for model behavior.', projects: [] },
      { name: 'Structured LLM outputs', use: 'Constrained model responses for predictable application handling.', projects: [] },
      { name: 'Conversational AI', use: 'Natural-language interfaces for product workflows.', projects: [] },
      { name: 'AI-assisted product workflows', use: 'Model-powered discovery, assistance and automation.', projects: [] },
      { name: 'Embeddings', use: 'Vector representations for semantic retrieval.', projects: ['cyber-ai'] },
      { name: 'Pinecone', use: 'Vector memory for retrieval in chat.', projects: ['cyber-ai'] },
      { name: 'Retrieval-augmented generation (RAG)', use: 'Grounding model responses with retrieved context.', projects: ['cyber-ai'] },
      { name: 'Zod', use: 'Schemas for tool arguments and API input.', projects: ['tunepal', 'creuto-sales-crm'], work: true },
    ],
  },
  {
    name: 'Integrations',
    skills: [
      { name: 'Model Context Protocol (MCP)', use: 'Connecting language models with external tools and context.', projects: [] },
      { name: 'MCP tool integration', use: 'Integrating callable tools into model-driven workflows.', projects: [] },
      { name: 'OAuth 2.0', use: 'Delegated authorization for connected services.', projects: ['tunepal', 'mino', 'upfynd'] },
      { name: 'PKCE', use: 'Proof Key for Code Exchange in OAuth authorization flows.', projects: [] },
      { name: 'Firebase Cloud Messaging', use: 'Push notification delivery.', projects: ['make-my-look', 'mandideals', 'brabima', 'creuto-sales-crm'], work: true },
      { name: 'Razorpay', use: 'Payment gateway integration.', projects: ['make-my-look', 'mandideals', 'divik', 'brabima'] },
      { name: 'ImageKit CDN', use: 'Image delivery and CDN integration.', projects: [] },
    ],
  },
  {
    name: 'Architecture and messaging',
    skills: [
      { name: 'Microservices', use: 'Services divided by product responsibility and ownership.', projects: [] },
      { name: 'Event-driven architecture', use: 'Asynchronous communication between independent services.', projects: [] },
      { name: 'Distributed systems', use: 'Systems designed around independent services and failure boundaries.', projects: [] },
      { name: 'Multi-tenant services', use: 'Service boundaries and data access scoped to each organization.', projects: [] },
      { name: 'System design', use: 'End-to-end design of service, data and communication boundaries.', projects: [] },
      { name: 'RabbitMQ', use: 'Durable events between services.', projects: ['tunepal', 'mino', 'edverise'], work: true },
      { name: 'BullMQ', use: 'Batched notification broadcasts.', projects: ['make-my-look', 'divik', 'brabima', 'creuto-sales-crm'], work: true },
      { name: 'Asynchronous workers', use: 'Background processing outside the request path.', projects: [] },
      { name: 'Retry and reconciliation workflows', use: 'Recoverable processing for work that crosses service boundaries.', projects: [] },
    ],
  },
  {
    name: 'Security',
    skills: [
      { name: 'JWT', use: 'Signed identity and authorization context for API requests.', projects: ['cyber-ai', 'tunepal', 'mino'] },
      { name: 'Role-based access control (RBAC)', use: 'Permissions checked against user roles and organization scope.', projects: [] },
      { name: 'bcrypt', use: 'Password hashing for account credentials.', projects: ['cyber-ai'] },
      { name: 'HTTP-only cookies', use: 'Browser session storage that is unavailable to client-side scripts.', projects: [] },
      { name: 'WebSocket authentication', use: 'Authenticating users and access before joining real-time channels.', projects: ['cyber-ai'] },
    ],
  },
  {
    name: 'DevOps and tools',
    skills: [
      { name: 'Docker', use: 'Repeatable services and local environments.', projects: ['cyber-ai', 'tunepal', 'mino', 'edverise'], work: true },
      { name: 'GitHub Actions', use: 'Tests, builds and deployments on push.', projects: ['cyber-ai', 'product-data-explorer'], work: true },
      { name: 'AWS', use: 'EC2 hosting and S3 object storage.', projects: ['cyber-ai'], work: true },
      { name: 'Nginx', use: 'Reverse proxy in front of a deployed app.', projects: ['cyber-ai'] },
      { name: 'Docker Compose', use: 'Local orchestration for multi-container applications.', projects: [] },
      { name: 'AWS EC2', use: 'Virtual server hosting for deployed applications.', projects: ['cyber-ai'] },
      { name: 'Linux', use: 'Command-line server administration and application operations.', projects: [] },
      { name: 'Monitoring', use: 'Observability practices for production application health.', projects: ['cyber-ai'] },
      { name: 'Structured logging', use: 'Consistent application events for diagnosis and operations.', projects: ['cyber-ai'] },
      { name: 'Git', use: 'Version control for collaborative software development.', projects: [] },
      { name: 'GitHub', use: 'Repository hosting and collaboration workflows.', projects: [] },
      { name: 'Postman', use: 'API exploration and request testing.', projects: [] },
    ],
  },
]
