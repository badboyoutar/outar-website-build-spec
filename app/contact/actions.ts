'use server'

import { industryOptions, scopeOptions } from './options'

export type EnquiryState = {
  status: 'idle' | 'error' | 'success'
  message?: string
  errors?: Partial<Record<'name' | 'email' | 'company' | 'industry' | 'challenge' | 'scope' | 'consent', string>>
  values?: Record<string, string>
}

const freeMailDomains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'icloud.com', 'aol.com', 'proton.me', 'protonmail.com']

const clean = (v: FormDataEntryValue | null, max: number) => String(v ?? '').trim().slice(0, max)

export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  if (clean(formData.get('website'), 200)) {
    return { status: 'success' }
  }

  const values = {
    name: clean(formData.get('name'), 120),
    email: clean(formData.get('email'), 200).toLowerCase(),
    company: clean(formData.get('company'), 160),
    industry: clean(formData.get('industry'), 80),
    challenge: clean(formData.get('challenge'), 3000),
    scope: clean(formData.get('scope'), 80),
    additional: clean(formData.get('additional'), 3000),
  }
  const consent = formData.get('consent') === 'on'
  const errors: EnquiryState['errors'] = {}

  if (values.name.length < 2) errors.name = 'Please enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) errors.email = 'Please enter a valid email address.'
  else if (freeMailDomains.includes(values.email.split('@')[1])) errors.email = 'Please use your business email address.'
  if (values.company.length < 2) errors.company = 'Please enter your company name.'
  if (!industryOptions.includes(values.industry as (typeof industryOptions)[number])) errors.industry = 'Please select an industry.'
  if (values.challenge.length < 20) errors.challenge = 'Please describe the challenge in at least 20 characters.'
  if (!scopeOptions.includes(values.scope as (typeof scopeOptions)[number])) errors.scope = 'Please select an estimated scope.'
  if (!consent) errors.consent = 'Please confirm you have read the privacy notice.'

  if (Object.keys(errors).length > 0) {
    return { status: 'error', message: 'Please correct the highlighted fields.', errors, values }
  }

  // Delivery is intentionally not wired yet (no backend at this stage).
  // Connect an email provider or CRM here to forward validated enquiries.

  return { status: 'success' }
}
