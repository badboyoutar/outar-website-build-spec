'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { usePrefersReducedMotion } from '@/components/demos/use-stepper'

const nodes = [
  { id: 'receive', label: 'Receive', title: 'Information in', lines: ['email · 3 attachments', 'classified: supplier quotation'] },
  { id: 'reason', label: 'Reason', title: 'Plan formed', lines: ['objective: compare vs RFQ-112', '4 steps · 3 tools'] },
  { id: 'execute', label: 'Execute', title: 'Tools called', lines: ['doc.extract() → 42 lines', 'erp.price_history()'] },
  { id: 'validate', label: 'Validate', title: 'Outputs checked', lines: ['spec compliance 4/4 rules', '1 exception flagged'] },
  { id: 'complete', label: 'Complete', title: 'Workflow closed', lines: ['report → buyer queue', 'trace stored · 18 events'] },
] as const

export function HeroTrace() {
  const reduced = usePrefersReducedMotion()
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (reduced) {
      setActive(nodes.length)
      return
    }
    const t = setInterval(() => setActive((a) => (a + 1) % (nodes.length + 2)), 1500)
    return () => clearInterval(t)
  }, [reduced])

  return (
    <figure className="border border-border bg-card/80">
      <figcaption className="flex items-center justify-between border-b border-border px-4 py-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
        <span>System trace {'·'} illustrative</span>
        <span className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className={cn('size-1.5', active >= nodes.length ? 'bg-success' : 'animate-pulse bg-primary')}
          />
          {active >= nodes.length ? 'Completed' : 'Running'}
        </span>
      </figcaption>
      <ol className="grid grid-cols-1 sm:grid-cols-5">
        {nodes.map((n, i) => {
          const state = active > i ? 'done' : active === i ? 'active' : 'pending'
          return (
            <li
              key={n.id}
              className={cn(
                'relative flex flex-col gap-3 border-b border-border p-4 transition-colors duration-500 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0',
                state === 'active' && 'bg-primary/[0.07]',
              )}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-muted-foreground">0{i + 1}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'size-2 transition-colors duration-500',
                    state === 'done' && 'bg-success',
                    state === 'active' && 'bg-primary',
                    state === 'pending' && 'border border-border',
                  )}
                />
              </div>
              <div>
                <p
                  className={cn(
                    'text-sm font-semibold uppercase tracking-wider transition-colors duration-500',
                    state === 'pending' ? 'text-muted-foreground/60' : 'text-foreground',
                  )}
                >
                  {n.label}
                </p>
                <p className="text-xs text-muted-foreground">{n.title}</p>
              </div>
              <ul
                className={cn(
                  'flex flex-col gap-1 font-mono text-[11px] leading-relaxed transition-opacity duration-500',
                  state === 'pending' ? 'opacity-0' : 'opacity-100',
                  state === 'active' ? 'text-primary' : 'text-muted-foreground',
                )}
              >
                {n.lines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              {state === 'active' && i < nodes.length - 1 && (
                <span aria-hidden="true" className="flow-line absolute -right-3 top-6 hidden h-px w-6 sm:block" />
              )}
            </li>
          )
        })}
      </ol>
    </figure>
  )
}
