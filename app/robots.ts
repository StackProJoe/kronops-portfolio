import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

// Open to search engines and AI assistants (ChatGPT, Claude, Perplexity, Gemini...).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: '/api/' }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
