import type { Metadata } from 'next'
import Link from 'next/link'
import { cms } from '@/lib/cms'
import { absoluteUrl } from '@/lib/site'
import { PageHero } from '@/components/site/page-hero'
import { Section } from '@/components/site/primitives'
import { CtaSection } from '@/components/site/cta-section'
import { JsonLd } from '@/components/site/json-ld'

const description = 'Technical resources from OUTAR on document reconciliation, AI evaluation, workflow economics, human oversight and procurement intelligence.'

export const metadata: Metadata = {
  title: 'Engineering Resources',
  description,
  alternates: { canonical: '/resources' },
  openGraph: { title: 'Engineering Resources | OUTAR', description, url: '/resources' },
  twitter: { title: 'Engineering Resources | OUTAR', description },
}

export default async function ResourcesPage() {
  const resources = (await cms.getEntries('resources'))
    .filter((resource) => resource.data.status === 'published')
    .sort((a, b) => a.data.order - b.data.order)

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'OUTAR Engineering Resources',
          description,
          url: absoluteUrl('/resources'),
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: resources.map((resource, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              item: {
                '@type': 'Article',
                name: resource.title,
                url: absoluteUrl(`/resources/${resource.slug}`),
              },
            })),
          },
        }}
      />
      <PageHero
        crumbs={[{ label: 'Resources', href: '/resources' }]}
        eyebrow="Engineering resources"
        title="Useful engineering, without the AI theatre."
        lead="Practical notes on comparing information, building reliable systems and deciding where automation belongs. Articles are undated rather than assigned invented publication dates."
      />
      {resources.length > 0 ? (
        <Section labelledBy="resources-heading" className="border-t border-rule">
          <h2 id="resources-heading" className="sr-only">All engineering resources</h2>
          <ol className="flex flex-col border-t border-border">
            {resources.map((resource) => (
              <li key={resource.slug} className="border-b border-border">
                <Link href={`/resources/${resource.slug}`} className="group grid gap-3 py-7 transition-colors md:grid-cols-[minmax(0,1fr)_2fr_auto] md:items-center md:gap-8 md:py-9">
                  <span className="font-mono text-xs uppercase tracking-widest text-primary">{resource.data.topic}</span>
                  <span className="flex flex-col gap-2">
                    <span className="text-xl font-semibold uppercase tracking-tight group-hover:text-primary md:text-2xl">{resource.title}</span>
                    <span className="text-sm leading-relaxed text-muted-foreground">{resource.data.description}</span>
                  </span>
                  <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Read article <span aria-hidden="true">{'→'}</span></span>
                </Link>
              </li>
            ))}
          </ol>
        </Section>
      ) : (
        <Section labelledBy="resources-empty">
          <div className="flex flex-col gap-4">
            <h2 id="resources-empty" className="text-2xl font-semibold">More engineering notes are in preparation.</h2>
            <p className="max-w-2xl leading-relaxed text-muted-foreground">Published resources will appear here once an editor marks them ready. Draft material stays private.</p>
          </div>
        </Section>
      )}
      <CtaSection title="Have a process worth investigating?" body="Start with the work, its data and its exceptions. The operational assessment helps frame the right first questions." />
    </>
  )
}
