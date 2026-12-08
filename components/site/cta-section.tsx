import { ButtonLink } from './button-link'
import { Container } from './primitives'

export function CtaSection({
  title = 'Have a complex process worth automating?',
  body = "Let's investigate the opportunity and engineer a system that delivers measurable results.",
}: {
  title?: string
  body?: string
}) {
  return (
    <section aria-labelledby="cta-heading" className="border-t border-rule bg-primary text-primary-foreground">
      <Container className="flex flex-col gap-10 py-20 md:flex-row md:items-end md:justify-between md:py-28">
        <div className="flex max-w-3xl flex-col gap-6">
          <h2
            id="cta-heading"
            className="text-balance text-4xl font-semibold uppercase leading-[0.98] tracking-tight md:text-6xl"
          >
            {title}
          </h2>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/80">{body}</p>
        </div>
        <ButtonLink
          href="/operational-assessment"
          className="shrink-0 bg-primary-foreground text-foreground hover:bg-primary-foreground/85"
        >
          Assess a Workflow
        </ButtonLink>
      </Container>
    </section>
  )
}
