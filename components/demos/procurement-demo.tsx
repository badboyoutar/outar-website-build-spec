'use client'

import { useMemo, useState } from 'react'
import { Check, Minus, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { DemoFrame } from './demo-frame'
import { useStepper } from './use-stepper'

const stages = ['Collect', 'Normalise', 'Check spec', 'Benchmark', 'Recommend']

const requirements = [
  { id: 'grade', label: 'Material grade S355' },
  { id: 'cert', label: 'EN 10204 3.1 certificate' },
  { id: 'lead', label: 'Lead time ≤ 6 weeks' },
  { id: 'warranty', label: 'Warranty ≥ 24 months' },
] as const

type Status = 'pass' | 'fail' | 'unclear'

const HISTORICAL_UNIT = 182.0

const suppliers: {
  name: string
  source: string
  unit: number
  checks: Record<(typeof requirements)[number]['id'], Status>
  note: string
}[] = [
  {
    name: 'Supplier A',
    source: 'PDF · EUR',
    unit: 176.4,
    checks: { grade: 'pass', cert: 'pass', lead: 'pass', warranty: 'pass' },
    note: 'Fully compliant.',
  },
  {
    name: 'Supplier B',
    source: 'XLSX · GBP',
    unit: 158.9,
    checks: { grade: 'pass', cert: 'unclear', lead: 'fail', warranty: 'pass' },
    note: 'Lowest price; 9-week lead time; certificate type not stated.',
  },
  {
    name: 'Supplier C',
    source: 'Email · USD',
    unit: 201.7,
    checks: { grade: 'pass', cert: 'pass', lead: 'pass', warranty: 'fail' },
    note: '12-month warranty; priced above historical average.',
  },
]

function StatusIcon({ s }: { s: Status }) {
  if (s === 'pass') return <Check className="size-4 text-success" aria-label="Compliant" />
  if (s === 'fail') return <X className="size-4 text-destructive" aria-label="Non-compliant" />
  return <Minus className="size-4 text-primary" aria-label="Unclear, needs clarification" />
}

export function ProcurementDemo() {
  const { step, running, done, run, reset } = useStepper(5, 750)
  const [strict, setStrict] = useState(true)
  const stage = done ? 5 : step

  const ranked = useMemo(() => {
    return suppliers
      .map((s) => {
        const fails = Object.values(s.checks).filter((c) => c === 'fail').length
        const unclear = Object.values(s.checks).filter((c) => c === 'unclear').length
        const variance = ((s.unit - HISTORICAL_UNIT) / HISTORICAL_UNIT) * 100
        return { ...s, fails, unclear, variance, eligible: strict ? fails === 0 && unclear === 0 : fails === 0 }
      })
      .sort((a, b) => Number(b.eligible) - Number(a.eligible) || a.unit - b.unit)
  }, [strict])

  return (
    <DemoFrame
      code="LAB-02"
      title="Supplier quotation comparison"
      stages={stages}
      activeStage={stage}
      running={running}
      done={done}
      onRun={run}
      onReset={reset}
      runLabel="Run comparison"
      controls={
        <label className="flex h-9 cursor-pointer items-center gap-2 border border-border px-3 text-sm text-muted-foreground">
          <input
            type="checkbox"
            checked={strict}
            onChange={(e) => setStrict(e.target.checked)}
            className="size-3.5 accent-primary"
          />
          Exclude unclear items
        </label>
      }
    >
      <div className="overflow-x-auto p-5">
        <table className="w-full min-w-[36rem] text-left text-sm">
          <caption className="sr-only">Supplier quotations compared against specification and historical price</caption>
          <thead>
            <tr className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              <th scope="col" className="pb-3 font-normal">Requirement</th>
              {suppliers.map((s) => (
                <th key={s.name} scope="col" className="pb-3 font-normal">
                  <span className="block text-foreground">{s.name}</span>
                  <span className={cn('block normal-case tracking-normal', step >= 1 ? 'opacity-100' : 'opacity-50')}>
                    {step >= 1 ? 'Normalised · GBP' : s.source}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {requirements.map((r) => (
              <tr key={r.id} className="border-t border-border">
                <th scope="row" className="py-2.5 pr-3 font-normal text-muted-foreground">
                  {r.label}
                </th>
                {suppliers.map((s) => (
                  <td key={s.name} className="py-2.5">
                    {step >= 2 ? <StatusIcon s={s.checks[r.id]} /> : <span className="text-muted-foreground/40">{'—'}</span>}
                  </td>
                ))}
              </tr>
            ))}
            <tr className="border-t border-border">
              <th scope="row" className="py-2.5 pr-3 font-normal text-muted-foreground">
                Unit price (GBP)
              </th>
              {suppliers.map((s) => (
                <td key={s.name} className="py-2.5 font-mono tabular-nums">
                  {step >= 1 ? s.unit.toFixed(2) : <span className="text-muted-foreground/40">{'—'}</span>}
                </td>
              ))}
            </tr>
            <tr className="border-t border-border">
              <th scope="row" className="py-2.5 pr-3 font-normal text-muted-foreground">
                vs. historical {HISTORICAL_UNIT.toFixed(2)}
              </th>
              {suppliers.map((s) => {
                const v = ((s.unit - HISTORICAL_UNIT) / HISTORICAL_UNIT) * 100
                return (
                  <td key={s.name} className="py-2.5">
                    {step >= 3 ? (
                      <span className="flex items-center gap-2">
                        <span className="relative h-1.5 w-16 bg-border" aria-hidden="true">
                          <span
                            className={cn('absolute top-0 h-full', v < 0 ? 'right-1/2 bg-success' : 'left-1/2 bg-primary')}
                            style={{ width: `${Math.min(50, Math.abs(v) * 2.5)}%` }}
                          />
                          <span className="absolute left-1/2 top-[-3px] h-3 w-px bg-muted-foreground" />
                        </span>
                        <span className="font-mono text-xs tabular-nums">
                          {v > 0 ? '+' : ''}
                          {v.toFixed(1)}%
                        </span>
                      </span>
                    ) : (
                      <span className="text-muted-foreground/40">{'—'}</span>
                    )}
                  </td>
                )
              })}
            </tr>
          </tbody>
        </table>
      </div>
      {done && (
        <div className="rise-in border-t border-border bg-background p-5">
          <p className="font-mono text-[11px] uppercase tracking-widest text-primary">Decision support · buyer approval required</p>
          <ol className="mt-3 flex flex-col gap-2 text-sm">
            {ranked.map((s, i) => (
              <li key={s.name} className={cn('flex flex-wrap items-baseline gap-x-3 gap-y-1', !s.eligible && 'text-muted-foreground')}>
                <span className="font-mono text-xs">{s.eligible ? `#${i + 1}` : 'EXCL'}</span>
                <span className="font-medium">{s.name}</span>
                <span className="text-muted-foreground">{s.note}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-sm text-muted-foreground">
            {strict
              ? 'Unclear items are treated as non-compliant. Toggle the filter to request clarification instead.'
              : 'Unclear items are allowed; the system would draft a clarification request to the supplier.'}
          </p>
        </div>
      )}
    </DemoFrame>
  )
}
