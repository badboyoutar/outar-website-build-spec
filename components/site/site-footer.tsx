import Link from 'next/link'
import { mainNav, site } from '@/lib/site'
import { solutions } from '@/lib/solutions'
import { Wordmark } from './wordmark'

export function SiteFooter() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-12 md:px-8">
        <div className="flex flex-col gap-5 md:col-span-5">
          <Wordmark />
          <p className="max-w-sm font-mono text-xs uppercase leading-relaxed tracking-widest text-muted-foreground">
            {site.tagline}
          </p>
        </div>
        <nav aria-label="Solutions" className="md:col-span-4">
          <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Solutions</h2>
          <ul className="mt-5 flex flex-col gap-3">
            {solutions.map((s) => (
              <li key={s.slug}>
                <Link href={`/solutions/${s.slug}`} className="text-sm text-foreground/85 hover:text-primary">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company" className="md:col-span-3">
          <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Company</h2>
          <ul className="mt-5 flex flex-col gap-3">
            {[...mainNav.filter((n) => n.href !== '/solutions'), { href: '/contact', label: 'Contact' }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-sm text-foreground/85 hover:text-primary">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-rule">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 font-mono text-xs text-muted-foreground md:flex-row md:justify-between md:px-8">
          <p>
            {'© '}
            {new Date().getFullYear()} OUTAR. All rights reserved.
          </p>
          <p>Interactive demonstrations on this site are simulated and clearly labelled.</p>
        </div>
      </div>
    </footer>
  )
}
