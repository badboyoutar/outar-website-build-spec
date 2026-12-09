'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { mainNav } from '@/lib/site'
import { cn } from '@/lib/utils'
import { Wordmark } from './wordmark'
import { ButtonLink } from './button-link'

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <Wordmark />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {mainNav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'text-sm transition-colors hover:text-foreground',
                      active ? 'text-foreground' : 'text-muted-foreground',
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <ButtonLink href="/operational-assessment" size="sm" className="hidden sm:inline-flex">
            Assess a Workflow
          </ButtonLink>
          <button
            type="button"
            className="grid size-10 place-items-center border border-border lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-background lg:hidden"
        >
          <ul className="flex flex-col border-t border-rule px-5">
            {[{ href: '/', label: 'Home' }, ...mainNav, { href: '/contact', label: 'Contact' }].map((item) => (
              <li key={item.href} className="border-b border-rule">
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? 'page' : undefined}
                  className="flex items-center justify-between py-5 text-xl"
                >
                  {item.label}
                  <span className="font-mono text-xs text-muted-foreground" aria-hidden="true">
                    {'→'}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="p-5">
            <ButtonLink href="/operational-assessment" className="w-full">
              Assess a Workflow
            </ButtonLink>
          </div>
        </nav>
      )}
    </header>
  )
}
