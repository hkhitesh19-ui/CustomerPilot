import type { Metadata } from 'next'
import { HomeNavbar } from '@/components/home/home-navbar'
import { HomeHeroAndAbout } from '@/components/home/home-hero-and-about'
import { HomePortfolioAndProcess } from '@/components/home/home-portfolio-and-process'
import { HomePackagesAndFooter } from '@/components/home/home-packages-and-footer'

export const metadata: Metadata = {
  title: 'CustomerPilot — Premium Websites & Custom Sales Machines',
  description:
    'We do not just build premium websites — we engineer custom Sales Machines tailored to your requirements: business sites, eCommerce stores, booking funnels & 3D interactive web apps.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'CustomerPilot — Premium Websites & Custom Sales Machines',
    description:
      'Custom-built websites, eCommerce stores & 3D interactive experiences engineered to generate leads, orders & automated customer retention.',
    url: 'https://customerpilot.in/',
    type: 'website',
  },
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <HomeNavbar />
      <main>
        <HomeHeroAndAbout />
        <HomePortfolioAndProcess />
        <HomePackagesAndFooter />
      </main>
    </div>
  )
}
