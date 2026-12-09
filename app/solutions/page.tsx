import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { solutions } from '@/lib/solutions'
import { PageHero } from '@/components/site/page-hero'
import { Section } from '@/components/site/primitives'
import { CtaSection } from '@/components/site/cta-section'

const description =
  'OUTAR engineering solutions for operational AI: reconciliation intelligence, document intelligence, procurement intelligence, workflow automation, agentic AI, enterprise integration and multi-agent systems.'

export const metadata: Metadata = {
  title: 'Solutions — Enterprise AI Automation',
  description,
  alternates: { canonical: '/solutions' },
  openGraph: { title: 'Solutions | OUTAR', description, url: '/solutions' },
}

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Solutions', href: '/solutions' }]}
        eyebrow="Solutions"
        title="Seven systems. Each built for a specific kind of work."
        lead="Every solution starts from a business process and its economics — not from a model. Choose the area closest to your challenge; most engagements combine several."
      />
      <Section labelledBy="solutions-list" className="border-t-0">
        <h2 id="solutions-list" className="sr-only">
          All solutions
        </h2>
        <ol className="flex flex-col border-t border-border">
          {solutions.map((s, i) => (
            <li key={s.slug} className="border-b border-border">
              <Link href={`/solutions/${s.slug}`} className="group grid gap-4 py-8 md:grid-cols-12 md:items-baseline">
                <span className="font-mono text-sm text-primary md:col-span-1">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="text-2xl font-semibold uppercase tracking-tight group-hover:text-primary md:col-span-5 md:text-3xl">
                  {s.title}
                </h3>
                <p className="leading-relaxed text-muted-foreground md:col-span-5">{s.short}</p>
                <ArrowUpRight
                  className="hidden size-6 justify-self-end text-muted-foreground group-hover:text-primary md:col-span-1 md:block"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ol>
      </Section>
      <CtaSection />
    </>
  )
}
