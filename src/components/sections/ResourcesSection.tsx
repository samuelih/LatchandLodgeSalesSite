'use client'

import { motion } from 'framer-motion'
import { SectionHeader } from '@/components/ui'
import { LeadMagnetCard } from '@/components/leadmagnets'

export default function ResourcesSection() {
  return (
    <section className="py-24 lg:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          badge="Free Resources"
          title="Helpful Guides &"
          highlight="Templates"
          description="Download our free resources to help you get started with vacation rental management."
          alignment="center"
          className="mb-16"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <LeadMagnetCard magnetId="starter-guide" />
          <LeadMagnetCard magnetId="preparation-checklist" />
          <LeadMagnetCard magnetId="pricing-calendar" />
          <LeadMagnetCard magnetId="guest-experience" />
        </div>
      </div>
    </section>
  )
}
