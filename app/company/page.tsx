import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { Section, SectionHeading } from '@/components/site/primitives'
import { CtaSection } from '@/components/site/cta-section'

const description =
  'OUTAR is an agentic AI and intelligent systems engineering company. Learn about our principles — monetization before supremacy and technical fidelity — and how we work with enterprises.'

export const metadata: Metadata = {
  title: 'Company',
  description,
  alternates: { canonical: '/company' },
  openGraph: { title: 'Company | OUTAR', description, url: '/company' },
}

const commitments = [
  { title: 'We do not sell hype.', body: 'We describe what a system does, how it is measured and where it falls short.' },
  { title: 'We do not invent evidence.', body: 'No fabricated clients, statistics or case studies. Results are reported only once measured.' },
  { title: 'We label our work.', body: 'Deployed systems, prototypes and concept demonstrations are always distinguished.' },
  { title: 'We build to be operated.', body: 'Documentation, monitoring and ownership are part of the delivery, not an afterthought.' },
]

export default function CompanyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Company', href: '/company' }]}
        eyebrow="Company"
        title="Outar engineers intelligent systems that produce measurable business value."
        lead="We are an AI engineering company. We identify where intelligent systems can transform a business process, then design, build and operate them to a measurable standard."
      />
      <Section labelledBy="philosophy">
        <SectionHeading id="philosophy" eyebrow="Philosophy" title="Two principles govern everything we build." />
        <div className="mt-12 grid gap-px border border-border bg-border md:grid-cols-2">
          <article className="flex flex-col gap-4 bg-background p-8 md:p-12">
            <h3 className="text-2xl font-semibold uppercase tracking-tight text-primary md:text-3xl">
              Monetization before supremacy.
            </h3>
            <p className="leading-relaxed text-muted-foreground">
              Technical ambition is valuable only when it serves a commercial outcome. We start with the systems that
              create value soonest, prove them, and expand from evidence — rather than chasing the most sophisticated
              architecture first.
            </p>
          </article>
          <article className="flex flex-col gap-4 bg-background p-8 md:p-12">
            <h3 className="text-2xl font-semibold uppercase tracking-tight text-primary md:text-3xl">
              Technical fidelity is the core of everything.
            </h3>
            <p className="leading-relaxed text-muted-foreground">
              A system is only as good as its behaviour under real conditions. We engineer for correctness, measure it
              rigorously and make every output traceable to its source.
            </p>
          </article>
        </div>
      </Section>
      <Section labelledBy="commitments">
        <SectionHeading id="commitments" eyebrow="Commitments" title="How we hold ourselves to account." />
        <dl className="mt-12 flex flex-col border-t border-border">
          {commitments.map((c) => (
            <div key={c.title} className="grid gap-2 border-b border-border py-6 md:grid-cols-12">
              <dt className="text-xl font-semibold md:col-span-5">{c.title}</dt>
              <dd className="leading-relaxed text-muted-foreground md:col-span-7">{c.body}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section labelledBy="who">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="who" eyebrow="Who we work with" title="International organisations with real operational complexity." />
          </div>
          <p className="text-lg leading-relaxed text-muted-foreground lg:col-span-7">
            Enterprises and mid-market businesses — manufacturers, construction and engineering firms, procurement and
            supply-chain organisations, and financial and professional services firms — that have processes worth
            automating and the appetite to do it properly.
          </p>
        </div>
      </Section>
      <CtaSection />
    </>
  )
}
