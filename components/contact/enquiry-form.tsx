'use client'

import { useActionState, useId } from 'react'
import { Check, Loader2 } from 'lucide-react'
import { submitEnquiry, type EnquiryState } from '@/app/contact/actions'
import { industryOptions, scopeOptions } from '@/app/contact/options'
import { cn } from '@/lib/utils'

const fieldClass =
  'w-full border border-border bg-input/40 px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-primary focus-visible:ring-2 focus-visible:ring-ring/40 aria-[invalid=true]:border-destructive'

function Field({
  id,
  label,
  hint,
  error,
  optional,
  children,
}: {
  id: string
  label: string
  hint?: string
  error?: string
  optional?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="flex items-baseline justify-between gap-4 text-sm font-medium">
        {label}
        {optional && <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Optional</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export function EnquiryForm() {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquiry, { status: 'idle' })
  const uid = useId()
  const id = (n: string) => `${uid}-${n}`
  const e = state.errors ?? {}
  const v = state.values ?? {}
  const describe = (n: keyof typeof e, hint = false) =>
    [hint ? id(`${n}-hint`) : null, e[n] ? id(`${n}-error`) : null].filter(Boolean).join(' ') || undefined

  if (state.status === 'success') {
    return (
      <div role="status" className="flex flex-col gap-5 border border-border bg-card p-8 md:p-12">
        <span className="flex size-10 items-center justify-center bg-success/15 text-success">
          <Check className="size-5" aria-hidden="true" />
        </span>
        <h2 className="text-2xl font-semibold uppercase tracking-tight">Enquiry received.</h2>
        <p className="max-w-prose leading-relaxed text-muted-foreground">
          Thank you. Your details have been validated and submitted. We review every enquiry personally and will
          respond to the business email you provided.
        </p>
      </div>
    )
  }

  return (
    <form action={action} noValidate className="flex flex-col gap-8" aria-describedby={state.message ? id('summary') : undefined}>
      {state.status === 'error' && state.message && (
        <p id={id('summary')} role="alert" className="border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm">
          {state.message}
        </p>
      )}

      <div className="hidden" aria-hidden="true">
        <label htmlFor={id('website')}>Website</label>
        <input id={id('website')} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={id('name')} label="Name" error={e.name}>
          <input id={id('name')} name="name" autoComplete="name" required defaultValue={v.name} aria-invalid={!!e.name} aria-describedby={describe('name')} className={fieldClass} />
        </Field>
        <Field id={id('email')} label="Business email" error={e.email}>
          <input id={id('email')} name="email" type="email" autoComplete="email" required defaultValue={v.email} aria-invalid={!!e.email} aria-describedby={describe('email')} className={fieldClass} />
        </Field>
        <Field id={id('company')} label="Company" error={e.company}>
          <input id={id('company')} name="company" autoComplete="organization" required defaultValue={v.company} aria-invalid={!!e.company} aria-describedby={describe('company')} className={fieldClass} />
        </Field>
        <Field id={id('industry')} label="Industry" error={e.industry}>
          <select id={id('industry')} name="industry" required defaultValue={v.industry ?? ''} aria-invalid={!!e.industry} aria-describedby={describe('industry')} className={cn(fieldClass, 'appearance-none')}>
            <option value="" disabled>
              Select an industry
            </option>
            {industryOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field id={id('challenge')} label="Business challenge" hint="Which process do you want to improve, and what makes it difficult today?" error={e.challenge}>
        <textarea id={id('challenge')} name="challenge" rows={5} required defaultValue={v.challenge} aria-invalid={!!e.challenge} aria-describedby={describe('challenge', true)} className={cn(fieldClass, 'resize-y leading-relaxed')} />
      </Field>

      <fieldset className="flex flex-col gap-3" aria-describedby={e.scope ? id('scope-error') : undefined}>
        <legend className="mb-1 text-sm font-medium">Estimated project scope</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {scopeOptions.map((o) => (
            <label
              key={o}
              className="flex cursor-pointer items-center gap-3 border border-border px-4 py-3 text-sm transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/10 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring/40"
            >
              <input type="radio" name="scope" value={o} defaultChecked={v.scope === o} className="accent-[var(--primary)]" />
              {o}
            </label>
          ))}
        </div>
        {e.scope && (
          <p id={id('scope-error')} className="text-sm text-destructive">
            {e.scope}
          </p>
        )}
      </fieldset>

      <Field id={id('additional')} label="Additional information" optional>
        <textarea id={id('additional')} name="additional" rows={3} defaultValue={v.additional} className={cn(fieldClass, 'resize-y leading-relaxed')} />
      </Field>

      <div className="flex flex-col gap-2">
        <label className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
          <input type="checkbox" name="consent" required aria-invalid={!!e.consent} aria-describedby={describe('consent')} className="mt-1 size-4 accent-[var(--primary)]" />
          <span>
            I have read the privacy notice and agree to Outar using these details to respond to my enquiry.
          </span>
        </label>
        {e.consent && (
          <p id={id('consent-error')} className="text-sm text-destructive">
            {e.consent}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center gap-2 self-start bg-primary px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-60"
      >
        {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
        {pending ? 'Submitting' : 'Submit enquiry'}
      </button>
    </form>
  )
}
