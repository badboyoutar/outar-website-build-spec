import type { Metadata } from 'next'
import { capabilities, principles } from '@/lib/content'
import { PageHero } from '@/components/site/page-hero'
import { Section, SectionHeading } from '@/components/site/primitives'
import { CtaSection } from '@/components/site/cta-section'
import { ButtonLink } from '@/components/site/button-link'

const description =
  'AI systems engineering at OUTAR: the architecture, evaluation and integration discipline behind agentic AI systems and intelligent workflow automation that operate reliably in production.'

export const metadata: Metadata = {
  title: 'AI Systems Engineering',
  description,
  alternates: { canonical: '/ai-systems-engineering' },
  openGraph: { title: 'AI Systems Engineering | OUTAR', description, url: '/ai-systems-engineering' },
}

const layers = [
  { name: 'Interface', body: 'Where work enters and leaves: email, forms, APIs, schedules, and the existing tools people use.' },
  { name: 'Orchestration', body: 'Durable workflows and agent loops that sequence steps, retry failures and hold state.' },
  { name: 'Intelligence', body: 'Models selected per task for reasoning, extraction, classification and drafting — never a single model by default.' },
  { name: 'Tools & data', body: 'Scoped connectors to ERP, CRM, databases and documents, with retrieval over approved knowledge.' },
  { name: 'Controls', body: 'Permissions, approval checkpoints, spend and iteration limits, and validation rules on every output.' },
  { name: 'Observability', body: 'Traces, evaluations, cost and quality metrics that make the system operable and auditable.' },
]

export default function AiSystemsEngineeringPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'AI Systems Engineering', href: '/ai-systems-engineering' }]}
        eyebrow="AI Systems Engineering"
        title="A model is a component. The system is the product."
        lead="The difference between an AI demonstration and an operational system is engineering: architecture, integration, controls and evaluation. That is what we do."
      />

      <Section labelledBy="stack">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <SectionHeading
              id="stack"
              eyebrow="Reference architecture"
              title="Six layers of a production AI system."
              lead="Every system we deliver is designed across these layers. Weakness in any one of them is where pilots usually fail."
            />
          </div>
          <ol className="flex flex-col border border-border lg:col-span-7">
            {layers.map((l, i) => (
              <li
                key={l.name}
                className="grid gap-2 border-b border-border p-5 last:border-b-0 sm:grid-cols-[8rem_1fr] sm:gap-6"
              >
                <span className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-primary">
                  <span className="text-muted-foreground">L{layers.length - i}</span>
                  {l.name}
                </span>
                <p className="text-sm leading-relaxed text-muted-foreground">{l.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section labelledBy="capabilities">
        <SectionHeading id="capabilities" eyebrow="Core capabilities" title="What the architecture enables." />
        <div className="mt-12 grid gap-px border border-border bg-border md:grid-cols-3">
          {capabilities.map((c) => (
            <article key={c.n} className="flex flex-col gap-4 bg-background p-6 md:p-8">
              <span className="font-mono text-sm text-primary">{c.n}</span>
              <h3 className="text-xl font-semibold uppercase tracking-tight">{c.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{c.body}</p>
              <ButtonLink href={c.href} variant="ghost" className="mt-auto justify-start">
                Read more
              </ButtonLink>
            </article>
          ))}
        </div>
      </Section>

      <Section labelledBy="principles">
        <SectionHeading
          id="principles"
          eyebrow="Engineering principles"
          title="Technical fidelity is the core of everything."
        />
        <dl className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p) => (
            <div key={p.title} className="flex flex-col gap-2 bg-background p-6">
              <dt className="font-semibold">{p.title}</dt>
              <dd className="text-sm leading-relaxed text-muted-foreground">{p.body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <CtaSection />
    </>
  )
}
