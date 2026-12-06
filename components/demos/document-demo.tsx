'use client'

import { AlertTriangle, Check, FileText } from 'lucide-react'
import { cn } from '@/lib/utils'
import { DemoFrame } from './demo-frame'
import { useStepper } from './use-stepper'

const stages = ['Ingest', 'Extract', 'Validate', 'Report']

type Field = { label: string; invoice: string; po: string; ref: string }

const fields: Field[] = [
  { label: 'Supplier', invoice: 'Northfield Fabrication Ltd', po: 'Northfield Fabrication Ltd', ref: 'p1 · header' },
  { label: 'PO reference', invoice: 'PO-20418', po: 'PO-20418', ref: 'p1 · line 4' },
  { label: 'Item', invoice: 'Steel bracket, galv. M12', po: 'Steel bracket, galv. M12', ref: 'p1 · table r1' },
  { label: 'Quantity', invoice: '1,250', po: '1,200', ref: 'p1 · table r1' },
  { label: 'Unit price', invoice: '4.85', po: '4.85', ref: 'p1 · table r1' },
  { label: 'Payment terms', invoice: '30 days', po: '60 days', ref: 'p1 · footer' },
  { label: 'Total (excl. tax)', invoice: '6,062.50', po: '5,820.00', ref: 'p1 · totals' },
]

// Total mismatch is a consequence of quantity, so it is reported as derived.
const mismatch = (f: Field) => f.invoice !== f.po

export function DocumentDemo() {
  // steps: 0 ingest, 1..7 extract each field, 8..14 validate each field, 15 report
  const total = 1 + fields.length * 2 + 1
  const { step, running, done, run, reset } = useStepper(total, 380)

  const extracted = Math.max(0, Math.min(fields.length, step))
  const validated = Math.max(0, Math.min(fields.length, step - fields.length))
  const stage = step < 0 ? -1 : done ? 4 : step === 0 ? 0 : step <= fields.length ? 1 : step <= fields.length * 2 ? 2 : 3
  const discrepancies = fields.filter(mismatch)

  return (
    <DemoFrame
      code="LAB-01"
      title="Invoice validation against purchase order"
      stages={stages}
      activeStage={stage}
      running={running}
      done={done}
      onRun={run}
      onReset={reset}
    >
      <div className="grid md:grid-cols-5">
        <div className="border-b border-border p-5 md:col-span-2 md:border-b-0 md:border-r">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Input document</p>
          <div
            className={cn(
              'relative flex flex-col gap-3 border border-border bg-background p-4 transition-opacity',
              step < 0 ? 'opacity-60' : 'opacity-100',
            )}
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-medium">
                <FileText className="size-4 text-primary" aria-hidden="true" />
                INV-88213.pdf
              </span>
              <span className="font-mono text-[10px] text-muted-foreground">1 page</span>
            </div>
            <div className="flex flex-col gap-1.5" aria-hidden="true">
              {[80, 55, 65, 40].map((w, i) => (
                <span key={i} className="h-1.5 bg-border" style={{ width: `${w}%` }} />
              ))}
            </div>
            <div className="grid grid-cols-4 gap-1 border-t border-border pt-3" aria-hidden="true">
              {Array.from({ length: 8 }).map((_, i) => (
                <span key={i} className={cn('h-1.5', i < 4 ? 'bg-muted-foreground/40' : 'bg-border')} />
              ))}
            </div>
            {step >= 0 && !done && (
              <span aria-hidden="true" className="flow-line pointer-events-none absolute inset-x-0 top-1/2 h-px" />
            )}
          </div>
          <p className="mt-4 font-mono text-[11px] leading-relaxed text-muted-foreground">
            Reference: PO-20418 (system of record)
          </p>
        </div>
        <div className="overflow-x-auto p-5 md:col-span-3">
          <table className="w-full min-w-[28rem] text-left text-sm">
            <caption className="sr-only">Extracted fields and validation result</caption>
            <thead>
              <tr className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                <th scope="col" className="pb-3 font-normal">Field</th>
                <th scope="col" className="pb-3 font-normal">Extracted</th>
                <th scope="col" className="pb-3 font-normal">PO value</th>
                <th scope="col" className="pb-3 font-normal">
                  <span className="sr-only">Status</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {fields.map((f, i) => {
                const isExtracted = i < extracted
                const isValidated = i < validated
                const bad = mismatch(f)
                return (
                  <tr key={f.label} className="border-t border-border">
                    <th scope="row" className="py-2.5 pr-3 font-normal text-muted-foreground">
                      {f.label}
                    </th>
                    <td className="py-2.5 pr-3">
                      {isExtracted ? (
                        <span className="flex flex-col">
                          <span className={cn(isValidated && bad && 'text-primary')}>{f.invoice}</span>
                          <span className="font-mono text-[10px] text-muted-foreground">{f.ref}</span>
                        </span>
                      ) : (
                        <span className="text-muted-foreground/40">{'—'}</span>
                      )}
                    </td>
                    <td className="py-2.5 pr-3 text-muted-foreground">{isValidated ? f.po : <span className="text-muted-foreground/40">{'—'}</span>}</td>
                    <td className="w-8 py-2.5">
                      {isValidated &&
                        (bad ? (
                          <AlertTriangle className="size-4 text-primary" aria-label="Discrepancy" />
                        ) : (
                          <Check className="size-4 text-success" aria-label="Match" />
                        ))}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
      {done && (
        <div className="rise-in border-t border-border bg-background p-5">
          <p className="font-mono text-[11px] uppercase tracking-widest text-primary">Structured report · held for review</p>
          <ul className="mt-3 flex flex-col gap-2 text-sm leading-relaxed">
            {discrepancies.map((d) => (
              <li key={d.label} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-primary" />
                <span>
                  <strong className="font-medium">{d.label}:</strong> invoice shows {d.invoice}, purchase order states{' '}
                  {d.po}.{d.label === 'Total (excl. tax)' && ' Derived from the quantity variance.'}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-muted-foreground">
            {fields.length - discrepancies.length} of {fields.length} fields matched. Invoice routed to accounts payable
            reviewer with source references attached; not posted to ERP.
          </p>
        </div>
      )}
    </DemoFrame>
  )
}
