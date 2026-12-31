import { Breadcrumbs, type Crumb } from './Breadcrumbs'

interface PageHeaderProps {
  title: string
  intro?: string
  crumbs: Crumb[]
  children?: React.ReactNode
}

export function PageHeader({ title, intro, crumbs, children }: PageHeaderProps) {
  return (
    <header className="shell pb-12 pt-6 lg:pb-16 lg:pt-10">
      <Breadcrumbs items={crumbs} />
      <h1 className="enter mt-6 max-w-[18ch] text-page lg:mt-10">{title}</h1>
      {intro && <p className="enter mt-5 max-w-[42rem] text-lead leading-relaxed text-text-2" style={{ '--delay': '70ms' } as React.CSSProperties}>{intro}</p>}
      {children}
    </header>
  )
}
