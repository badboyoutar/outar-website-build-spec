import type { Metadata } from 'next'
import Link from 'next/link'
import { industries } from '@/lib/content'
import { solutions } from '@/lib/solutions'
import { PageHero } from '@/components/site/page-hero'
import { Container } from '@/components/site/primitives'
import { CtaSection } from '@/components/site/cta-section'

const description =
  'Business process automation for construction and engineering, manufacturing and procurement, finance and professional services, and logistics and supply chain organisations.'

export const metadata: Metadata = {
  title: 'Industries — Business Process Automation',
  description,
  alternates: { canonical: '/industries' },
  openGraph: { title: 'Industries | OUTAR', description, url: '/industries' },
}

const slugFor = (title: string) => solutions.find((s) => s.title === title)?.slug

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Industries', href: '/industries' }]}
        eyebrow="Industries"
        title="Built for document-heavy, coordination-heavy operations."
        lead="We focus on sectors where process complexity is high, errors are costly and skilled people spend too much time on routine work."
      />
      {industries.map((ind, i) => (
        <section key={ind.slug} id={ind.slug} aria-labelledby={`${ind.slug}-h`} className="border-t border-rule py-16 md:py-24">
          <Container className="grid gap-10 lg:grid-cols-12">
            <div className="flex flex-col gap-4 lg:col-span-5">
              <span className="font-mono text-xs text-primary">
                Sector {i + 1}/{industries.length}
              </span>
              <h2 id={`${ind.slug}-h`} className="text-balance text-3xl font-semibold uppercase leading-tight tracking-tight md:text-4xl">
                {ind.title}
              </h2>
              <p className="leading-relaxed text-muted-foreground">{ind.summary}</p>
            </div>
            <div className="flex flex-col gap-8 lg:col-span-6 lg:col-start-7">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Problems we address</h3>
                <ul className="mt-4 flex flex-col border-t border-border">
                  {ind.problems.map((p) => (
                    <li key={p} className="flex gap-4 border-b border-border py-4 leading-relaxed">
                      <span aria-hidden="true" className="mt-3 h-px w-4 shrink-0 bg-primary" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Relevant systems</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {ind.systems.map((sys) => {
                    const slug = slugFor(sys)
                    return (
                      <li key={sys}>
                        {slug ? (
                          <Link href={`/solutions/${slug}`} className="inline-flex border border-border px-3 py-2 text-sm hover:border-primary hover:text-primary">
                            {sys}
                          </Link>
                        ) : (
                          <span className="inline-flex border border-border px-3 py-2 text-sm">{sys}</span>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>
          </Container>
        </section>
      ))}
      <CtaSection />
    </>
  )
}
