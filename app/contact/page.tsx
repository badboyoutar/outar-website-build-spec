import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { Container } from '@/components/site/primitives'
import { EnquiryForm } from '@/components/contact/enquiry-form'

const description =
  'Discuss an AI project with OUTAR. Tell us about the business process you want to automate and we will assess the opportunity for agentic AI or intelligent workflow automation.'

export const metadata: Metadata = {
  title: 'Contact — Discuss an AI Project',
  description,
  alternates: { canonical: '/contact' },
  openGraph: { title: 'Discuss an AI Project | OUTAR', description, url: '/contact' },
}

const next = [
  'We review your enquiry and assess whether it is a good fit.',
  'If it is, we arrange a discovery conversation about the process, data and economics.',
  'We recommend a path — or tell you honestly that automation is not the right answer.',
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Contact', href: '/contact' }]}
        eyebrow="Contact"
        title="Discuss an AI project."
        lead="Describe the process you want to improve. The more specific you are, the more useful our first response will be."
      />
      <section aria-label="Project enquiry" className="border-t border-rule py-16 md:py-24">
        <Container className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <EnquiryForm />
          </div>
          <aside className="flex flex-col gap-10 lg:col-span-4 lg:col-start-9">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">What happens next</h2>
              <ol className="mt-4 flex flex-col border-t border-border">
                {next.map((n, i) => (
                  <li key={n} className="flex gap-4 border-b border-border py-4 text-sm leading-relaxed">
                    <span className="font-mono text-primary">{i + 1}</span>
                    {n}
                  </li>
                ))}
              </ol>
            </div>
            <div id="privacy" className="flex flex-col gap-3 border border-border p-6 text-sm leading-relaxed text-muted-foreground">
              <h2 className="font-mono text-xs uppercase tracking-widest text-foreground">Privacy notice</h2>
              <p>
                We use the information you submit only to respond to your enquiry and to assess a potential engagement.
                We do not sell it, share it with third parties for marketing, or add you to mailing lists.
              </p>
              <p>
                Please do not include confidential or personal data about third parties in this form. You can ask us to
                delete your enquiry at any time by replying to our response.
              </p>
            </div>
          </aside>
        </Container>
      </section>
    </>
  )
}
