import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Content } from 'v0-cms/react'
import { cms } from '@/lib/cms'
import { absoluteUrl, site } from '@/lib/site'
import { PageHero } from '@/components/site/page-hero'
import { Section } from '@/components/site/primitives'
import { CtaSection } from '@/components/site/cta-section'
import { JsonLd } from '@/components/site/json-ld'

export async function generateStaticParams() {
  const resources = await cms.getEntries('resources')
  return resources.filter((resource) => resource.data.status === 'published').map((resource) => ({ slug: resource.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const resource = await cms.getEntry('resources', slug)
  if (!resource || resource.data.status !== 'published') return {}
  const url = `/resources/${resource.slug}`
  return {
    title: resource.title,
    description: resource.data.description,
    alternates: { canonical: url },
    openGraph: { title: `${resource.title} | OUTAR`, description: resource.data.description, url, type: 'article' },
    twitter: { title: `${resource.title} | OUTAR`, description: resource.data.description },
  }
}

export default async function ResourceArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const resource = await cms.getEntry('resources', slug)
  if (!resource || resource.data.status !== 'published') notFound()

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: resource.title,
          description: resource.data.description,
          articleSection: resource.data.topic,
          url: absoluteUrl(`/resources/${resource.slug}`),
          author: { '@type': 'Organization', name: site.name, url: site.url },
          publisher: { '@type': 'Organization', name: site.name, url: site.url },
        }}
      />
      <PageHero
        crumbs={[{ label: 'Resources', href: '/resources' }, { label: resource.title, href: `/resources/${resource.slug}` }]}
        eyebrow={resource.data.topic}
        title={resource.title}
        lead={resource.data.description}
      />
      <Section labelledBy="resource-content" className="border-t border-rule">
        <div className="grid gap-12 lg:grid-cols-12">
          <aside className="flex flex-col gap-4 border-t border-border pt-5 lg:col-span-3">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">In this resource</p>
            <ul className="flex flex-col gap-2">
              {resource.data.tags.map((tag) => <li key={tag} className="text-sm text-muted-foreground">{tag}</li>)}
            </ul>
            <Link href="/resources" className="mt-3 text-sm underline decoration-border underline-offset-4 hover:text-primary">All resources</Link>
          </aside>
          <article id="resource-content" className="resource-content min-w-0 lg:col-span-8 lg:col-start-5">
            <Content markdown={resource.body} />
          </article>
        </div>
      </Section>
      <CtaSection title="Put the process in context." body="Use the operational assessment to describe the workflow, current systems and exceptions before choosing an AI approach." />
    </>
  )
}
