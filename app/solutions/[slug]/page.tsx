import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getSolution, solutions } from '@/lib/solutions'
import { absoluteUrl, site } from '@/lib/site'
import { PageHero } from '@/components/site/page-hero'
import { Section, SectionHeading } from '@/components/site/primitives'
import { CtaSection } from '@/components/site/cta-section'
import { JsonLd } from '@/components/site/json-ld'
import { DemoByKey } from '@/components/demos/demo-by-key'
import { ReconciliationArchitecture } from '@/components/site/reconciliation-architecture'
import { ReconciliationDemo } from '@/components/demos/reconciliation-demo'

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const s = getSolution(slug)
  if (!s) return {}
  const path = `/solutions/${s.slug}`
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: path },
    openGraph: { title: `${s.metaTitle} | OUTAR`, description: s.metaDescription, url: path, type: 'website' },
    twitter: { title: `${s.metaTitle} | OUTAR`, description: s.metaDescription },
  }
}

function List({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-col border-t border-border">
      {items.map((i) => (
        <li key={i} className="flex gap-4 border-b border-border py-4 leading-relaxed">
          <span aria-hidden="true" className="mt-3 h-px w-4 shrink-0 bg-primary" />
          {i}
        </li>
      ))}
    </ul>
  )
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const s = getSolution(slug)
  if (!s) notFound()
  const related = solutions.filter((x) => x.slug !== s.slug).slice(0, 3)

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: s.title,
          serviceType: s.title,
          description: s.metaDescription,
          url: absoluteUrl(`/solutions/${s.slug}`),
          provider: { '@type': 'Organization', name: site.name, url: site.url },
          areaServed: 'Worldwide',
        }}
      />
      <PageHero
        crumbs={[
          { label: 'Solutions', href: '/solutions' },
          { label: s.title, href: `/solutions/${s.slug}` },
        ]}
        eyebrow="Solution"
        title={s.title}
        lead={s.short}
      />

      <Section labelledBy="problem">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="problem" eyebrow="1 · The business problem" title="Where the work is lost." />
          </div>
          <div className="flex flex-col gap-8 lg:col-span-7">
            <p className="text-pretty text-xl leading-relaxed">{s.problem.lead}</p>
            <List items={s.problem.points} />
          </div>
        </div>
      </Section>

      <Section labelledBy="intervention">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="intervention" eyebrow="2 · Technical intervention" title="What we engineer." />
          </div>
          <p className="text-pretty text-xl leading-relaxed text-foreground/90 lg:col-span-7">{s.intervention}</p>
        </div>
      </Section>

      <Section labelledBy="operation">
        <SectionHeading id="operation" eyebrow="3 · How the system operates" title="System flow." />
        <ol className="mt-12 grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-flow-col lg:grid-cols-none">
          {s.operation.map((o, i) => (
            <li key={o.step} className="flex flex-col gap-3 bg-background p-6">
              <span className="font-mono text-xs text-primary">
                {String(i + 1).padStart(2, '0')} {'→'}
              </span>
              <h3 className="font-semibold uppercase tracking-wide">{o.step}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{o.detail}</p>
            </li>
          ))}
        </ol>
        {slug === 'reconciliation-intelligence' ? (
          <div className="mt-14"><ReconciliationDemo /></div>
        ) : s.demo ? (
          <div className="mt-14"><DemoByKey demo={s.demo} /></div>
        ) : null}
      </Section>

      {slug === 'reconciliation-intelligence' && <ReconciliationArchitecture />}

      <Section labelledBy="requirements">
        <div className="grid gap-16 lg:grid-cols-2">
          <div className="flex flex-col gap-8">
            <SectionHeading id="requirements" eyebrow="4 · Integration requirements" title="What we need from you." />
            <List items={s.integration} />
          </div>
          <div className="flex flex-col gap-8">
            <SectionHeading eyebrow="5 · Reliability & evaluation" title="How we prove it works." />
            <List items={s.reliability} />
          </div>
        </div>
      </Section>

      <Section labelledBy="outcomes">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="outcomes"
              eyebrow="6 · Potential measurable outcomes"
              title="What we measure."
              lead="These are the outcomes we define and track with you. Specific targets are set during discovery from your baseline data — we do not quote figures before we have measured."
            />
          </div>
          <ul className="grid gap-px self-start border border-border bg-border sm:grid-cols-2 lg:col-span-7">
            {s.outcomes.map((o) => (
              <li key={o} className="bg-background p-6 leading-relaxed">
                {o}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section labelledBy="related">
        <SectionHeading id="related" eyebrow="Related solutions" title="Systems that work together." />
        <ul className="mt-10 grid gap-px border border-border bg-border md:grid-cols-3">
          {related.map((r) => (
            <li key={r.slug} className="bg-background">
              <Link href={`/solutions/${r.slug}`} className="group flex h-full flex-col gap-3 p-6">
                <h3 className="font-semibold group-hover:text-primary">{r.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{r.short}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaSection
        title={`Evaluate ${s.title.toLowerCase()} for your operation.`}
        body="Start with a discovery conversation. We will assess the process, the data and the economics before recommending anything."
      />
    </>
  )
}
