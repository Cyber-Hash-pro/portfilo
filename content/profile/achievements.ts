export interface Achievement {
  title: string
  context: string
  body: string
  href?: string
  linkLabel?: string
}

export const achievements: Achievement[] = [
  {
    title: 'A multi-tenant Sales CRM',
    context: 'Creuto Cloud, 2026',
    body: 'Lead management, sales follow-ups, role-based access and customer notification features delivered as part of the Creuto team.',
    href: '/projects/creuto-sales-crm/',
    linkLabel: 'Read the CRM case study',
  },
  {
    title: 'Discovery, badges and analytics for Edverise',
    context: 'Creuto Cloud, 2026',
    body: 'Product contributions across badges, account access, company discovery, lead attribution and reporting.',
    href: '/projects/edverise/',
    linkLabel: 'Read the Edverise case study',
  },
  {
    title: 'An agent that acts as its user',
    context: 'TunePal, 2025',
    body: 'A LangGraph agent with five tools. Each tool calls the music API with the signed-in user’s own token.',
    href: '/projects/tunepal/',
    linkLabel: 'Read the TunePal case study',
  },
  {
    title: 'Job Ready Cohort, Full Stack Development',
    context: 'Sheryians Coding School, 2025',
    body: 'Certification covering frontend, backend and DevOps. Credential ID 9808d600.',
  },
]

export const workFacts = [
  { value: '7+', label: 'live platforms contributed to' },
  { value: '110+', label: 'commerce REST APIs' },
  { value: '16', label: 'OAuth-scoped MCP tools' },
] as const

export const specializations = [
  'Backend architecture',
  'LLM agents and tool calling',
  'Event-driven messaging',
  'Real-time applications',
  'React and Next.js interfaces',
] as const
