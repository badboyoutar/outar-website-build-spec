import Link from 'next/link'
import { absoluteUrl } from '@/lib/site'
import { Container, Eyebrow } from './primitives'
import { JsonLd } from './json-ld'

export type Crumb = { label: string; href: string }

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ label: 'Home', href: '/' }, ...items]
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: absoluteUrl(c.href),
    })),
  }
  return (
    <>
      <JsonLd data={schema} />
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          {all.map((c, i) => {
            const last = i === all.length - 1
            return (
              <li key={c.href} className="flex items-center gap-2">
                {last ? (
                  <span aria-current="page" className="text-foreground/80">
                    {c.label}
                  </span>
                ) : (
                  <>
                    <Link href={c.href} className="hover:text-foreground">
                      {c.label}
                    </Link>
                    <span aria-hidden="true">/</span>
                  </>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
    </>
  )
}

export function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  children,
}: {
  crumbs: Crumb[]
  eyebrow: string
  title: React.ReactNode
  lead: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <div className="grid-blueprint relative border-b border-rule">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/40 to-background" />
      <Container className="relative flex flex-col gap-10 pb-16 pt-10 md:pb-24 md:pt-14">
        <Breadcrumbs items={crumbs} />
        <div className="flex max-w-4xl flex-col gap-6">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="text-balance text-4xl font-semibold uppercase leading-[1] tracking-tight md:text-7xl">
            {title}
          </h1>
          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">{lead}</p>
        </div>
        {children}
      </Container>
    </div>
  )
}
