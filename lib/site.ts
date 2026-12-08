export const site = {
  name: 'OUTAR',
  tagline: 'Engineering Intelligence. Automating Execution.',
  headline: 'Intelligence that does the work.',
  description:
    'OUTAR is an agentic AI and intelligent systems engineering company. We design and deploy AI systems that automate complex business processes and produce measurable operational improvements.',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://outar-website-build-spec.vercel.app').replace(/\/$/, ''),
} as const

export const mainNav = [
  { href: '/ai-systems-engineering', label: 'AI Systems Engineering' },
  { href: '/solutions', label: 'Solutions' },
  { href: '/industries', label: 'Industries' },
  { href: '/engineering-approach', label: 'Approach' },
  { href: '/intelligence-lab', label: 'Intelligence Lab' },
  { href: '/resources', label: 'Resources' },
  { href: '/company', label: 'Company' },
] as const

export function absoluteUrl(path = '/') {
  return `${site.url}${path === '/' ? '' : path}`
}
