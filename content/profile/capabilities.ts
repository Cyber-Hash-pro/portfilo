export interface Capability {
  icon: 'layers' | 'route' | 'database' | 'bot' | 'workflow' | 'shield'
  title: string
  body: string
  project: { slug: string; label: string }
}

export const capabilities: Capability[] = [
  {
    icon: 'layers',
    title: 'Product development',
    body: 'Take a feature from data model to screen, including the empty, loading and error states around it.',
    project: { slug: 'product-data-explorer', label: 'Product Data Explorer' },
  },
  {
    icon: 'route',
    title: 'Backend architecture',
    body: 'Divide a product into services with clear ownership, then pick HTTP, sockets or a queue for each connection.',
    project: { slug: 'tunepal', label: 'TunePal' },
  },
  {
    icon: 'database',
    title: 'Data modeling',
    body: 'Separate transactional writes from analytical reads, and use constraints to keep duplicates out.',
    project: { slug: 'edverise', label: 'Edverise' },
  },
  {
    icon: 'bot',
    title: 'AI integration',
    body: 'Give a model typed tools, bounded inputs and the caller’s permissions, so its actions stay predictable.',
    project: { slug: 'tunepal', label: 'TunePal' },
  },
  {
    icon: 'workflow',
    title: 'Workflow automation',
    body: 'Move slow or repeated work into queues and batches so the person who triggered it does not wait.',
    project: { slug: 'creuto-sales-crm', label: 'Sales CRM' },
  },
  {
    icon: 'shield',
    title: 'Access control',
    body: 'Scope every read and write to an organization and a role, enforced below the interface.',
    project: { slug: 'mino', label: 'Mino' },
  },
]

export const requestFlow = [
  { id: 'interface', label: 'Interface', body: 'Someone submits a form. The screen confirms the request was received.' },
  { id: 'api', label: 'API', body: 'The API checks who they are, what they may do and whether the input is valid.' },
  { id: 'processing', label: 'Processing', body: 'Slow work, such as sending notifications, goes to a queue for a worker.' },
  { id: 'database', label: 'Database', body: 'The result is saved once, even if the same message arrives twice.' },
  { id: 'response', label: 'Response', body: 'The screen updates with the real outcome.' },
] as const
