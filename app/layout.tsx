import type { Metadata } from 'next'
import { Sora, Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { Nav } from '@/components/Nav'
import { ScrollFx } from '@/components/ScrollFx'
import { JsonLd } from '@/components/JsonLd'
import { BUSINESS, SITE_URL } from '@/lib/site'

const sora = Sora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sora',
  display: 'swap',
})

const geist = Geist({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-geist',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-geist-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Kronops — AI Automation Consulting',
  description:
    'I go into businesses, find bottlenecks, and implement AI and automation that saves time and increases profit.',
  icons: {
    icon: '/favicon.ico',
    apple: '/logo.png',
  },
}


const organization = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#business`,
  name: BUSINESS.name,
  legalName: BUSINESS.legalName,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/logo.png`,
  email: BUSINESS.email,
  description: BUSINESS.description,
  founder: { '@type': 'Person', name: BUSINESS.founder, jobTitle: 'Founder' },
  address: {
    '@type': 'PostalAddress',
    addressLocality: BUSINESS.city,
    addressRegion: BUSINESS.region,
    addressCountry: BUSINESS.country,
  },
  areaServed: [{ '@type': 'City', name: 'Miami' }, { '@type': 'AdministrativeArea', name: 'Miami-Dade County' }, 'United States'],
  knowsAbout: ['AI automation', 'Business process automation', 'Document OCR', 'n8n', 'Claude API', 'Next.js'],
  makesOffer: [
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: 'AI automation consulting',
        description: 'Map how a business works, find the bottleneck, then build the AI or automation that removes it.',
      },
    },
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'SoftwareApplication',
        name: 'SwiftDocPro',
        url: 'https://swiftdocpro.com',
        applicationCategory: 'BusinessApplication',
        description:
          'Document software for property appraisal and records offices: OCR transcript, extracted fields that cite their page, and answers only from the document.',
      },
    },
  ],
}

const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: BUSINESS.name,
  publisher: { '@id': `${SITE_URL}/#business` },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${geist.variable} ${geistMono.variable}`}>
      <body>
        <JsonLd data={organization} />
        <JsonLd data={website} />
        <ScrollFx />
        <Nav />
        {children}
      </body>
    </html>
  )
}
