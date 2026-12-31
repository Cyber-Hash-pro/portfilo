import { profile } from '@content/profile/profile'
import { Artwork } from '@/components/ui/Artwork'
import { ArrowLink } from '@/components/ui/Button'

export function AboutPreview() {
  return (
    <section aria-labelledby="about-title" className="shell grid gap-x-8 gap-y-10 py-section lg:grid-cols-12 lg:items-center">
      <div data-mask className="max-w-md overflow-hidden rounded-base lg:col-span-4 lg:max-w-none">
        <div data-parallax className="scale-110">
          <Artwork
            src="/images/artwork/studio.webp"
            alt="Illustration of an engineer at a desk, seen from behind in evening light"
            width={1024}
            height={1536}
            sizes="(min-width: 1024px) 420px, 90vw"
            className="aspect-[4/5]"
          />
        </div>
      </div>
      <div className="lg:col-span-7 lg:col-start-6">
        <h2 id="about-title" data-reveal className="max-w-[16ch] text-section">I like the part users never see</h2>
        <div data-stagger className="mt-7 max-w-[38rem] space-y-5 text-lead leading-relaxed text-text-2">
          {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <ArrowLink href="/about/" className="mt-6">More about me</ArrowLink>
      </div>
    </section>
  )
}
