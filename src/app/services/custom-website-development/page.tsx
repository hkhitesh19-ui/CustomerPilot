import type { Metadata } from 'next'
import { BreadcrumbJsonLd } from '@/components/seo/json-ld'
import { CustomWebsiteClient } from '@/components/services/custom-website/custom-website-client'

export const metadata: Metadata = {
  title: 'Custom Website Development — High-Converting Business Websites & Apps',
  description:
    'Websites that turn local searches into booked customers. Custom business websites, eCommerce stores, booking systems, and SaaS web apps starting at $499 with a 48-hour free personalized demo.',
  keywords: [
    'custom website development',
    'small business website design',
    'ecommerce website development',
    'conversion focused web design',
    'booking website automation',
    'custom web application development',
    'CustomerPilot web studio',
  ],
  alternates: {
    canonical: 'https://customerpilot.in/services/custom-website-development',
  },
  openGraph: {
    title: 'Custom Website Development That Grows Your Business | CustomerPilot',
    description:
      'Get a 48-hour free personalized website demo from your Google Maps link. Flat transparent packages starting at $499 with pre-wired CustomerPilot Growth OS tools.',
    url: 'https://customerpilot.in/services/custom-website-development',
    siteName: 'CustomerPilot',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
}

const CUSTOM_WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'CustomerPilot Custom Website Development',
  provider: {
    '@type': 'Organization',
    name: 'CustomerPilot Technologies',
    url: 'https://customerpilot.in',
  },
  serviceType: 'Custom Website & Web Application Development',
  areaServed: ['US', 'IN', 'Global'],
  offers: {
    '@type': 'AggregateOffer',
    lowPrice: '499',
    highPrice: '1499',
    priceCurrency: 'USD',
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
