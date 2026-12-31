import { specializations, workFacts } from '@content/profile/achievements'
import { profile } from '@content/profile/profile'

export function Credibility() {
  return (
    <section aria-labelledby="credibility-title" className="border-y border-line bg-bg-2">
      <div className="shell grid gap-x-8 gap-y-8 py-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-4">
          <h2 id="credibility-title" className="font-display text-heading font-semibold tracking-tight">Currently at Creuto Cloud</h2>
          <p className="mt-1 text-text-2">{profile.currentRole}. {profile.availability}.</p>
        </div>
        <dl className="grid grid-cols-3 gap-4 lg:col-span-5">
          {workFacts.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse justify-end border-l border-line-strong pl-4">
              <dt className="text-[0.9375rem] leading-snug text-text-2">{label}</dt>
              <dd className="font-display text-title font-semibold leading-tight">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="leading-relaxed text-text-2 lg:col-span-3">
          I specialize in {specializations.slice(0, -1).map((item) => item.replace(/^(?!LLM|React)./, (c) => c.toLowerCase())).join(', ')}, and {specializations.at(-1)}.
        </p>
      </div>
    </section>
  )
}
