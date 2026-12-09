import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { capabilities, experiments, industries, principles, problems, stages } from '@/lib/content'
import { ButtonLink } from '@/components/site/button-link'
import { Section, SectionHeading, StatusTag } from '@/components/site/primitives'

export function ProblemSection() {
  return (
    <Section labelledBy="problem-heading">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            id="problem-heading"
            eyebrow="The gap"
            title="Businesses don't need more AI experiments. They need systems that work."
          />
        </div>
        <div className="flex flex-col gap-6 text-pretty text-lg leading-relaxed text-muted-foreground lg:col-span-6 lg:col-start-7">
          <p>
            A convincing demonstration takes an afternoon. A system that handles real documents, real exceptions and
            real integrations — every day, at known quality — is an engineering discipline.
          </p>
          <p>
            Most AI initiatives stall in the space between the two. Outar works in that space: we take operational
            processes that depend on manual effort and engineer systems that perform them dependably.
          </p>
        </div>
      </div>
      <ul className="mt-16 grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
        {problems.map((p) => (
          <li key={p.title} className="flex flex-col gap-2 border-b border-r border-border p-6 md:p-8">
            <h3 className="font-semibold">{p.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{p.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export function ReconciliationSection() {
  return (
    <Section labelledBy="reconciliation-feature-heading">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
        <div className="flex flex-col gap-7 lg:col-span-5">
          <SectionHeading
            id="reconciliation-feature-heading"
            eyebrow="Market-entry capability · document-intensive operations"
            title="Reconciliation intelligence for work where details matter."
            lead="Compare BOQs, drawings, specifications, quotations, invoices and certificates—then trace each finding back to its source."
          />
          <ButtonLink href="/solutions/reconciliation-intelligence">Explore Reconciliation Intelligence</ButtonLink>
        </div>
        <div className="flex flex-col border-t border-border lg:col-span-6 lg:col-start-7">
          {[
            ['EXTRACT', 'Turn pages and tables into typed, reviewable fields.'],
            ['COMPARE', 'Match values and obligations across selected sources.'],
            ['VERIFY', 'Apply explicit rules and attach evidence to each discrepancy.'],
            ['ESCALATE', 'Route ambiguity and consequential decisions to a person.'],
          ].map(([label, detail]) => (
            <div key={label} className="grid gap-2 border-b border-border py-5 sm:grid-cols-[1fr_2fr] sm:gap-6">
              <span className="font-mono text-xs tracking-widest text-primary">{label}</span>
              <p className="text-sm leading-relaxed text-muted-foreground">{detail}</p>
            </div>
          ))}
          <p className="pt-5 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Concept demonstration · simulated data · no production processing</p>
        </div>
      </div>
    </Section>
  )
}

export function CapabilitiesSection() {
  return (
    <Section labelledBy="capabilities-heading">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          id="capabilities-heading"
          eyebrow="Capabilities"
          title="AI engineering. Applied to the work that gets done."
        />
        <ButtonLink href="/solutions" variant="ghost">
          All solutions
        </ButtonLink>
      </div>
      <ol className="mt-14 flex flex-col border-t border-border">
        {capabilities.map((c) => (
          <li key={c.n} className="border-b border-border">
            <Link
              href={c.href}
              className="group grid gap-4 py-8 transition-colors md:grid-cols-12 md:items-baseline md:py-10"
            >
              <span className="font-mono text-sm text-primary md:col-span-1">{c.n}</span>
              <h3 className="text-2xl font-semibold uppercase tracking-tight md:col-span-5 md:text-4xl">{c.title}</h3>
              <p className="leading-relaxed text-muted-foreground md:col-span-5">{c.body}</p>
              <ArrowUpRight
                className="hidden size-6 justify-self-end text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary md:col-span-1 md:block"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function IndustriesSection() {
  return (
    <Section labelledBy="industries-heading">
      <SectionHeading
        id="industries-heading"
        eyebrow="Industry applications"
        title="Where process complexity meets operational cost."
        lead="Our systems target document-heavy, coordination-heavy environments where errors are expensive and manual effort is high."
      />
      <div className="mt-14 grid gap-px border border-border bg-border md:grid-cols-2">
        {industries.map((ind) => (
          <article key={ind.slug} className={`flex flex-col gap-5 bg-background p-6 md:p-10 ${ind.slug === 'construction-engineering' ? 'md:col-span-2 lg:col-span-2' : ''}`}>
            <h3 className="text-xl font-semibold uppercase tracking-tight md:text-2xl">{ind.title}</h3>
            <p className="leading-relaxed text-muted-foreground">{ind.summary}</p>
            <ul className="flex flex-col gap-2 text-sm">
              {ind.problems.map((p) => (
                <li key={p} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 h-px w-3 shrink-0 bg-primary" />
                  {p}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="mt-8">
        <ButtonLink href="/industries" variant="ghost">
          Explore industries
        </ButtonLink>
      </div>
    </Section>
  )
}

export function ApproachSection() {
  return (
    <Section labelledBy="approach-heading">
      <SectionHeading
        id="approach-heading"
        eyebrow="Engineering approach"
        title="Discover → Architect → Engineer → Validate → Deploy → Optimise."
        lead="A disciplined sequence that moves from commercial opportunity to measured production performance."
      />
      <ol className="mt-14 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {stages.map((s, i) => (
          <li key={s.name} className="flex flex-col gap-4 bg-background p-6 md:p-8">
            <span className="font-mono text-xs text-primary">
              Stage {i + 1}/{stages.length}
            </span>
            <h3 className="text-xl font-semibold uppercase tracking-tight">{s.name}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{s.body}</p>
          </li>
        ))}
      </ol>
      <div className="mt-8">
        <ButtonLink href="/engineering-approach" variant="ghost">
          How we engineer
        </ButtonLink>
      </div>
    </Section>
  )
}

export function PrinciplesSection() {
  return (
    <Section labelledBy="principles-heading">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="flex flex-col gap-8 lg:col-span-5">
          <SectionHeading
            id="principles-heading"
            eyebrow="Technical credibility"
            title="Technical fidelity is the core of everything."
            lead="Production AI is judged on behaviour under real conditions. These principles govern every system we build."
          />
          <p className="border-l-2 border-primary pl-5 font-mono text-xs uppercase leading-relaxed tracking-widest text-muted-foreground">
            Monetization before supremacy. We build what produces value first, and refine from evidence.
          </p>
        </div>
        <dl className="flex flex-col border-t border-border lg:col-span-6 lg:col-start-7">
          {principles.map((p) => (
            <div key={p.title} className="grid gap-2 border-b border-border py-5 sm:grid-cols-3 sm:gap-6">
              <dt className="font-semibold">{p.title}</dt>
              <dd className="text-sm leading-relaxed text-muted-foreground sm:col-span-2">{p.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}

export function LabSection() {
  return (
    <Section labelledBy="lab-heading">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          id="lab-heading"
          eyebrow="Intelligence Lab"
          title="Where we test before we promise."
          lead="Our research and experimentation function. Every item is labelled for what it is — the demonstrations below are frontend simulations, not deployed systems."
        />
        <ButtonLink href="/intelligence-lab" variant="outline">
          Enter the Lab
        </ButtonLink>
      </div>
      <ul className="mt-14 grid gap-px border border-border bg-border md:grid-cols-3">
        {experiments.map((e) => (
          <li key={e.id} className="bg-background">
            <Link href={`/intelligence-lab#${e.id}`} className="group flex h-full flex-col gap-5 p-6 md:p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-muted-foreground">{e.code}</span>
                <StatusTag tone="amber">{e.status}</StatusTag>
              </div>
              <h3 className="text-xl font-semibold group-hover:text-primary">{e.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{e.summary}</p>
              <span className="mt-auto font-mono text-xs uppercase tracking-widest text-foreground/80">
                Run demonstration {'→'}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  )
}
