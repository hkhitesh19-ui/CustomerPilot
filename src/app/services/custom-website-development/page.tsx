import type { Metadata } from 'next'
import { BreadcrumbJsonLd } from '@/components/seo/json-ld'
import { CustomWebsiteClient } from '@/components/services/custom-website/custom-website-client'

export const metadata: Metadata = {
  title: 'Christmas Special Website Development Offers 2026 — Starting ₹999 | CustomerPilot',
  description:
    'Professional Websites to Grow Your Business Online. Christmas Special Offer (15 Dec – 31 Dec 2026): Up to 50% OFF! Mini Website ₹999, Business ₹4,999, Professional ₹7,999, E-commerce ₹14,999, 3D Interactive ₹34,999 (+18% GST).',
  keywords: [
    'Christmas website development offer 2026',
    'custom website development India',
    'website design pricing INR',
    'ecommerce website development ₹14999',
    '3D interactive website Three.js',
    'business website ₹4999',
    'CustomerPilot web studio',
  ],
  alternates: {
    canonical: 'https://customerpilot.in/services/custom-website-development',
  },
  openGraph: {
    title: '🎄 Christmas Special Website Development Offers 2026 | Up to 50% OFF',
    description:
      'Valid 15 Dec – 31 Dec 2026. Custom Mini, Business, Professional, E-commerce & 3D Interactive websites starting at ₹999 (excl. 18% GST).',
    url: 'https://customerpilot.in/services/custom-website-development',
    siteName: 'CustomerPilot',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
}

const CUSTOM_WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'CustomerPilot Christmas Special Website Development 2026',
  provider: {
    '@type': 'Organization',
    name: 'CustomerPilot Technologies',
    url: 'https://customerpilot.in',
  },
  serviceType: 'Custom Website, E-commerce & 3D Interactive Web Development',
  areaServed: ['IN', 'Global'],
  offers: {
    '@type': 'AggregateOffer',
    lowPrice: '999',
    highPrice: '34999',
    priceCurrency: 'INR',
  },
}

export default function CustomWebsiteDevelopmentPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(CUSTOM_WEBSITE_SCHEMA) }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: 'https://customerpilot.in' },
          { name: 'Services', url: 'https://customerpilot.in/services' },
          {
            name: 'Custom Website Development',
            url: 'https://customerpilot.in/services/custom-website-development',
          },
        ]}
      />
      <CustomWebsiteClient />
    </>
  )
}
