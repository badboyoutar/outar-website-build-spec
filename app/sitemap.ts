import type { MetadataRoute } from 'next'
import { absoluteUrl, mainNav } from '@/lib/site'
import { solutions } from '@/lib/solutions'
import { cms } from '@/lib/cms'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const resources = (await cms.getEntries('resources')).filter((resource) => resource.data.status === 'published')
  const paths = ['/', ...mainNav.map((n) => n.href), ...solutions.map((s) => `/solutions/${s.slug}`), ...resources.map((r) => `/resources/${r.slug}`), '/operational-assessment', '/contact']
  return paths.map((p) => ({
    url: absoluteUrl(p),
    changeFrequency: 'monthly',
    priority: p === '/' ? 1 : p.startsWith('/solutions/') ? 0.8 : 0.7,
  }))
}
