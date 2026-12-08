import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { OpportunityAssessment } from '@/components/site/opportunity-assessment'

const description = 'Map an operational process, estimate its current manual effort and review AI readiness with a transparent, private, in-browser assessment.'

export const metadata: Metadata = {
  title: 'Operational Opportunity Assessment',
  description,
  alternates: { canonical: '/operational-assessment' },
  openGraph: { title: 'Operational Opportunity Assessment | OUTAR', description, url: '/operational-assessment' },
  twitter: { title: 'Operational Opportunity Assessment | OUTAR', description },
}

export default function OperationalAssessmentPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Operational assessment', href: '/operational-assessment' }]}
        eyebrow="Opportunity assessment"
        title="Start with the work."
        lead="Describe a real operational process. Get a transparent baseline, a first-pass suitability view and practical readiness recommendations—without submitting your answers."
      />
      <OpportunityAssessment />
    </>
  )
}
