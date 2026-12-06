import type { Metadata } from 'next'
import { stages } from '@/lib/content'
import { PageHero } from '@/components/site/page-hero'
import { Section, SectionHeading } from '@/components/site/primitives'
import { CtaSection } from '@/components/site/cta-section'

const description =
  'The OUTAR engineering approach: Discover, Architect, Engineer, Validate, Deploy and Optimise — a disciplined method for moving enterprise AI automation from opportunity to measured production performance.'

export const metadata: Metadata = {
  title: 'Engineering Approach',
  description,
  alternates: { canonical: '/engineering-approach' },
  openGraph: { title: 'Engineering Approach | OUTAR', description, url: '/engineering-approach' },
}

const deliverables: Record<string, string[]> = {
  Discover: ['Process map with exceptions', 'Baseline measurements', 'Opportunity and feasibility assessment'],
  Architect: ['System architecture', 'Permission and approval model', 'Evaluation criteria and thresholds'],
  Engineer: ['Working system on real data', 'Integrations and connectors', 'Tracing and logging'],
  Validate: ['Evaluation results vs. thresholds', 'Failure-mode analysis', 'Go / no-go recommendation'],
  Deploy: ['Staged production release', 'Monitoring and alerting', 'Runbooks and ownership'],
  Optimise: ['Production performance reports', 'Versioned improvements', 'Cost and quality tuning'],
}

export default function ApproachPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Engineering Approach', href: '/engineering-approach' }]}
        eyebrow="Engineering approach"
        title="Discover → Architect → Engineer → Validate → Deploy → Optimise."
        lead="Monetization before supremacy: we prioritise the systems that produce value soonest, prove them against evidence, and improve them from production data."
      />
      <Section labelledBy="stages" className="border-t-0">
        <h2 id="stages" className="sr-only">
          Stages
        </h2>
        <ol className="flex flex-col border-t border-border">
          {stages.map((s, i) => (
            <li key={s.name} className="grid gap-6 border-b border-border py-10 md:grid-cols-12">
              <div className="flex items-baseline gap-4 md:col-span-4">
                <span className="font-mono text-sm text-primary">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="text-3xl font-semibold uppercase tracking-tight">{s.name}</h3>
              </div>
              <p className="leading-relaxed text-muted-foreground md:col-span-4">{s.body}</p>
              <div className="md:col-span-4">
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Outputs</p>
                <ul className="mt-3 flex flex-col gap-2 text-sm">
                  {deliverables[s.name].map((d) => (
                    <li key={d} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-primary" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <Section labelledBy="gates">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="gates" eyebrow="Decision gates" title="Every stage can stop the project." />
          </div>
          <div className="flex flex-col gap-6 text-lg leading-relaxed text-muted-foreground lg:col-span-7">
            <p>
              Discovery can conclude that automation is not worth it. Validation can conclude that a system does not yet
              meet its thresholds. We treat these as successful outcomes: they protect your investment.
            </p>
            <p>Nothing moves to production on the strength of a demonstration alone.</p>
          </div>
        </div>
      </Section>
      <CtaSection />
    </>
  )
}
