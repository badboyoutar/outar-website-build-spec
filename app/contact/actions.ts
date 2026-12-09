'use server'

import { industryOptions, scopeOptions } from './options'
import { deliverEnquiry, type EnquiryPayload } from '@/lib/enquiry-delivery'

export type EnquiryState = {
  status: 'idle' | 'error' | 'unavailable' | 'success'
  message?: string
  errors?: Partial<Record<'name' | 'email' | 'company' | 'industry' | 'challenge' | 'scope' | 'additional' | 'consent', string>>
  values?: Record<string, string>
}

const readText = (formData: FormData, name: string) => {
  const value = formData.get(name)
  return typeof value === 'string' ? value.trim() : ''
}

export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  if (readText(formData, 'website')) {
    return { status: 'error', message: 'The enquiry could not be accepted.' }
  }

  const raw = {
    name: readText(formData, 'name'),
    email: readText(formData, 'email').toLowerCase(),
    company: readText(formData, 'company'),
    industry: readText(formData, 'industry'),
    challenge: readText(formData, 'challenge'),
    scope: readText(formData, 'scope'),
    additional: readText(formData, 'additional'),
  }
  const values = {
    name: raw.name.slice(0, 120),
    email: raw.email.slice(0, 254),
    company: raw.company.slice(0, 160),
    industry: raw.industry.slice(0, 80),
    challenge: raw.challenge.slice(0, 3000),
    scope: raw.scope.slice(0, 80),
    additional: raw.additional.slice(0, 3000),
    consent: formData.get('consent') === 'on' ? 'on' : '',
  }
  const errors: EnquiryState['errors'] = {}

  if (raw.name.length > 120) errors.name = 'Keep your name under 120 characters.'
  else if (values.name.length < 2) errors.name = 'Please enter your full name.'
  if (raw.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) errors.email = 'Please enter a valid email address.'
  if (raw.company.length > 160) errors.company = 'Keep your company name under 160 characters.'
  else if (values.company.length < 2) errors.company = 'Please enter your company name.'
  if (raw.industry.length > 80 || !industryOptions.includes(values.industry as (typeof industryOptions)[number])) errors.industry = 'Please select an industry.'
  if (raw.challenge.length > 3000) errors.challenge = 'Keep the challenge description under 3,000 characters.'
  else if (values.challenge.length < 20) errors.challenge = 'Please describe the challenge in at least 20 characters.'
  if (raw.scope.length > 80 || !scopeOptions.includes(values.scope as (typeof scopeOptions)[number])) errors.scope = 'Please select an estimated scope.'
  if (raw.additional.length > 3000) errors.additional = 'Keep additional information under 3,000 characters.'
  if (values.consent !== 'on') errors.consent = 'Please confirm you have read the privacy notice.'

  if (Object.keys(errors).length > 0) {
    return { status: 'error', message: 'Please correct the highlighted fields.', errors, values }
  }

  const payload: EnquiryPayload = {
    name: values.name,
    email: values.email,
    company: values.company,
    industry: values.industry,
    challenge: values.challenge,
    scope: values.scope,
    additional: values.additional,
  }
  const result = await deliverEnquiry(null, payload)

  if (result === 'sent') {
    return { status: 'success', message: 'Your enquiry was delivered.', values }
  }
  if (result === 'failed') {
    return {
      status: 'error',
      message: 'Delivery could not be confirmed. Do not resubmit until the delivery service has been checked; your entries remain below.',
      values,
    }
  }
  return {
    status: 'unavailable',
    message: 'Your enquiry has not been sent. Delivery is not configured, and no enquiry was stored. Your entries remain below.',
    values,
  }
}
