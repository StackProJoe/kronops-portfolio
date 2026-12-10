import type { MetadataRoute } from 'next'
import { getAllProjects } from '@/lib/projects'
import { SITE_URL } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: 'monthly', priority: 1 },
    ...getAllProjects().map((p) => ({
      url: `${SITE_URL}/work/${p.slug}`,
      changeFrequency: 'monthly' as const,
      priority: p.featured ? 0.8 : 0.5,
    })),
  ]
}
