import type { Metadata } from 'next'
import { experiments } from '@/lib/content'
import { absoluteUrl, site } from '@/lib/site'
import { PageHero } from '@/components/site/page-hero'
import { Container, StatusTag } from '@/components/site/primitives'
import { CtaSection } from '@/components/site/cta-section'
import { JsonLd } from '@/components/site/json-ld'
import { DemoByKey } from '@/components/demos/demo-by-key'

const description =
  'The OUTAR Intelligence Lab: research and interactive concept demonstrations of document intelligence, procurement intelligence and agentic AI execution. All demonstrations are clearly labelled simulations.'

export const metadata: Metadata = {
  title: 'Intelligence Lab',
  description,
  alternates: { canonical: '/intelligence-lab' },
  openGraph: { title: 'Intelligence Lab | OUTAR', description, url: '/intelligence-lab', type: 'article' },
}

const legend = [
  { label: 'Deployed system', body: 'Operating in a production environment.' },
  { label: 'Prototype', body: 'Built and tested on real data, not in production.' },
  { label: 'Concept demonstration', body: 'A simulation illustrating how a system behaves.' },
]

export default function LabPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'Intelligence Lab: concept demonstrations of agentic AI systems',
          description,
          url: absoluteUrl('/intelligence-lab'),
          author: { '@type': 'Organization', name: site.name },
          publisher: { '@type': 'Organization', name: site.name },
        }}
      />
      <PageHero
        crumbs={[{ label: 'Intelligence Lab', href: '/intelligence-lab' }]}
        eyebrow="Intelligence Lab"
        title="Where we test before we promise."
        lead="The Lab is our research and experimentation function. We publish what we explore, and label every item for exactly what it is."
      >
        <dl className="grid gap-px border border-border bg-border md:grid-cols-3">
          {legend.map((l) => (
            <div key={l.label} className="flex flex-col gap-2 bg-background p-5">
              <dt>
                <StatusTag tone={l.label === 'Concept demonstration' ? 'amber' : 'muted'}>{l.label}</StatusTag>
              </dt>
              <dd className="text-sm text-muted-foreground">{l.body}</dd>
            </div>
          ))}
        </dl>
      </PageHero>
      {experiments.map((e) => (
        <section key={e.id} id={e.id} aria-labelledby={`${e.id}-h`} className="scroll-mt-20 border-t border-rule py-16 md:py-24">
          <Container className="flex flex-col gap-10">
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="flex flex-col gap-4 lg:col-span-6">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-muted-foreground">{e.code}</span>
                  <StatusTag tone="amber">{e.status}</StatusTag>
                </div>
                <h2 id={`${e.id}-h`} className="text-balance text-3xl font-semibold uppercase tracking-tight md:text-4xl">
                  {e.title}
                </h2>
              </div>
              <p className="self-end leading-relaxed text-muted-foreground lg:col-span-5 lg:col-start-8">{e.summary}</p>
            </div>
            <DemoByKey demo={e.id} />
          </Container>
        </section>
      ))}
      <CtaSection title="Have a process you want tested?" body="Bring us a real workflow. We will tell you honestly whether it is ready for automation." />
    </>
  )
}
