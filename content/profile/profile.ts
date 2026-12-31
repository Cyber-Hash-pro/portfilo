export const profile = {
  name: 'Nilesh Patil',
  initials: 'NP',
  title: 'Full-Stack, Backend & Forward-Deployed Engineer',
  targetRoles: ['Full-Stack Engineer', 'Backend Engineer', 'Forward-Deployed Engineer', 'AI Systems Engineer'],
  currentRole: 'Software Development Engineer (Part-time)',
  employer: 'Creuto Cloud Private Limited',
  email: 'np103177@gmail.com',
  phone: '+91-7972590399',
  location: 'Jalgaon, Maharashtra, India',
  availability: 'Open to full-time roles and freelance projects',
  headline: 'From interface to infrastructure, I build the whole system.',
  intro:
    'I design NestJS and Node.js services, event-driven pipelines and LLM agents, then build the React interfaces people use to reach them.',
  statement: 'Backend services, AI agents and the interfaces on top of them.',
  about: [
    'I am a developer from Jalgaon, Maharashtra. I work as a part-time Software Development Engineer at Creuto Cloud while finishing a B.Tech in Computer Science and Engineering.',
    'Most of my work sits between a user action and everything that has to happen because of it: the API that validates it, the queue that carries it, the worker that finishes it, and the interface that reports back.',
    'At Creuto that means commerce APIs, payment integrity, company-scoped analytics, MCP tools and multi-tenant publishing. In my own projects it means music rooms that stay in sync and AI agents that can act, but only with the permissions of the person asking.',
    'I enjoy owning a feature beyond its first working demo: shaping the data it needs, connecting the interface, writing useful tests, and following up on what happens after release. Working across commerce, bookings, publishing and AI products has taught me to ask better questions before I start building.',
    'Outside team projects, I build to explore ideas hands-on. Cyber-AI, TunePal and Mino are where I practice complete product development, from a small interface detail to a dependable backend. I share bits of that process and everyday work on Instagram.',
  ],
  journey: [
    {
      period: '2023',
      title: 'Started engineering, started shipping',
      body: 'I began my B.Tech at G H Raisoni College and started building projects of my own alongside it.',
    },
    {
      period: '2025',
      title: 'Full stack, then distributed',
      body: 'I completed the Sheryians Job Ready Cohort across frontend, backend and DevOps. The same year I built TunePal, which split a music product into separate services joined by HTTP, WebSockets and a message broker.',
    },
    {
      period: '2026',
      title: 'Production work with a team',
      body: 'After a January–February internship at Lavange, I joined Creuto Cloud as an SDE intern from February to May. I now work part-time across commerce, analytics and AI product integrations.',
    },
  ],
  principles: [
    {
      title: 'Start from the failure',
      body: 'Before I choose a queue or a cache, I ask what the user sees when it stops working. The answer usually decides the design.',
    },
    {
      title: 'Put the rule where it cannot be skipped',
      body: 'A hidden button is not access control. Permissions belong in the service or the database, and the interface mirrors them.',
    },
    {
      title: 'Keep the model on a short lead',
      body: 'An LLM can choose which tool to call. It should not choose whose data that tool reads. Identity comes from the session.',
    },
  ],
  interests: ['LLM agents and tool calling', 'Event-driven architecture', 'Real-time collaboration', 'Analytical databases'],
  goals:
    'I want to join a team that builds products with demanding backends, where I can own services from schema to deployment and keep going deeper into AI engineering.',
  education: {
    degree: 'Bachelor of Technology',
    field: 'Computer Science and Engineering',
    institution: 'G H Raisoni College of Engineering and Management',
    location: 'Jalgaon, Maharashtra',
    period: '2023 – 2027',
  },
} as const

export const resume = {
  file: '/resume/Nilesh-Patil-Resume.pdf',
  updatedAt: '2026-12-31',
} as const

export const contactFormConfig = {
  web3formsKey: '5d380131-c47b-4b8a-9cd8-57df5a81d5fa',
  fromName: 'cyberhash.tech Portfolio',
} as const
