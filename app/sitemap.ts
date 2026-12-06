import type { MetadataRoute } from 'next'
import { absoluteUrl, mainNav } from '@/lib/site'
import { solutions } from '@/lib/solutions'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', ...mainNav.map((n) => n.href), ...solutions.map((s) => `/solutions/${s.slug}`), '/contact']
  return paths.map((p) => ({
    url: absoluteUrl(p),
    changeFrequency: 'monthly',
    priority: p === '/' ? 1 : p.startsWith('/solutions/') ? 0.8 : 0.7,
  }))
}
