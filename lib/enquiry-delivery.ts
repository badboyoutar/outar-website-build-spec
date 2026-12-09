export type EnquiryPayload = {
  name: string
  email: string
  company: string
  industry: string
  challenge: string
  scope: string
  additional: string
}

export interface EnquiryDeliveryAdapter {
  deliver(payload: EnquiryPayload): Promise<void>
}

export type EnquiryDeliveryResult = 'sent' | 'unconfigured' | 'failed'

export async function deliverEnquiry(
  adapter: EnquiryDeliveryAdapter | null,
  payload: EnquiryPayload,
): Promise<EnquiryDeliveryResult> {
  if (!adapter) return 'unconfigured'

  try {
    await adapter.deliver(payload)
    return 'sent'
  } catch {
    return 'failed'
  }
}
