'use client'

import React, { useState, useRef } from 'react'
import { SiteShell } from './site-shell'
import { HeroAndObjections } from './hero-and-objections'
import { WebsiteExplorerAndDemos } from './website-explorer-and-demos'
import { SalesMachineInfographic } from './sales-machine-infographic'
import { OutcomesAndGrowthOS } from './outcomes-and-growth-os'
import { PricingAndEstimator } from './pricing-and-estimator'
import { ChristmasComparisonAndTerms } from './christmas-comparison-and-terms'
import { ProcessFaqAndInquiry } from './process-faq-and-inquiry'

export function CustomWebsiteClient() {
  const [selectedPackage, setSelectedPackage] = useState<string>('Business Website (₹4,999)')
  const [estimatedRange, setEstimatedRange] = useState<string>('')
  const nameInputRef = useRef<HTMLInputElement | null>(null)

  const scrollToFormAndFocus = (packageValue?: string, rangeLabel?: string) => {
    if (packageValue) {
      setSelectedPackage(packageValue)
    }
    if (rangeLabel !== undefined) {
      setEstimatedRange(rangeLabel)
    }
    const formEl = document.getElementById('inquiry-form')
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    setTimeout(() => {
      nameInputRef.current?.focus()
    }, 500)
  }

  return (
    <SiteShell onQuoteClick={() => scrollToFormAndFocus()}>
      <HeroAndObjections onSelectQuickQuote={() => scrollToFormAndFocus()} />
      <WebsiteExplorerAndDemos
        onExploreCategory={(pkg) => scrollToFormAndFocus(pkg)}
      />
      <SalesMachineInfographic onActionClick={() => scrollToFormAndFocus()} />
      <OutcomesAndGrowthOS />
      <PricingAndEstimator
        onSelectPackage={(pkg, range) => scrollToFormAndFocus(pkg, range)}
      />
      <ChristmasComparisonAndTerms />
      <ProcessFaqAndInquiry
        selectedPackage={selectedPackage}
        onPackageChange={setSelectedPackage}
        estimatedRange={estimatedRange}
        nameInputRef={nameInputRef}
      />
    </SiteShell>
  )
}
