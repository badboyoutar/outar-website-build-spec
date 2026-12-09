import type { Metadata } from 'next'
import { Hero } from '@/components/home/hero'
import {
  ApproachSection,
  CapabilitiesSection,
  IndustriesSection,
  LabSection,
  PrinciplesSection,
  ProblemSection,
  ReconciliationSection,
} from '@/components/home/sections'
import { CtaSection } from '@/components/site/cta-section'

export const metadata: Metadata = {
  title: { absolute: 'OUTAR — Agentic AI Development & Enterprise AI Automation' },
  description:
    'OUTAR engineers agentic AI systems, intelligent workflow automation and AI systems integration that automate complex business processes and deliver measurable operational results.',
  alternates: { canonical: '/' },
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProblemSection />
      <ReconciliationSection />
      <CapabilitiesSection />
      <IndustriesSection />
      <ApproachSection />
      <PrinciplesSection />
      <LabSection />
      <CtaSection />
    </>
  )
}
