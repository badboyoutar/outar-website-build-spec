import { ButtonLink } from '@/components/site/button-link'
import { Container, Eyebrow } from '@/components/site/primitives'
import { HeroTrace } from './hero-trace'

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="grid-blueprint relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/30 via-background/70 to-background" />
      <Container className="relative flex flex-col gap-14 pb-20 pt-16 md:gap-20 md:pb-28 md:pt-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="flex flex-col gap-8 lg:col-span-8">
            <Eyebrow className="rise-in">Engineering intelligence. Automating execution.</Eyebrow>
            <h1
              id="hero-heading"
              className="rise-in text-balance text-5xl font-semibold uppercase leading-[0.92] tracking-tight [animation-delay:80ms] sm:text-7xl lg:text-[6.5rem]"
            >
              Intelligence that does the <span className="text-primary">work.</span>
            </h1>
          </div>
          <div className="rise-in flex flex-col gap-8 [animation-delay:200ms] lg:col-span-4">
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
              We engineer intelligent systems that automate complex business processes, improve operational performance
              and turn emerging AI capabilities into measurable business outcomes.
            </p>
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap lg:flex-col">
              <ButtonLink href="/operational-assessment">Explore an Operational Opportunity</ButtonLink>
              <ButtonLink href="/engineering-approach" variant="outline">
                Examine Our Engineering Approach
              </ButtonLink>
            </div>
          </div>
        </div>
        <div className="rise-in [animation-delay:320ms]">
          <HeroTrace />
        </div>
      </Container>
    </section>
  )
}
