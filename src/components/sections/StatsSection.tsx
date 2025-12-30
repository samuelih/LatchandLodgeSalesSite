'use client'

import { motion } from 'framer-motion'
import { StatsGrid } from '@/components/ui'

const stats = [
  { value: 50, suffix: '+', label: 'Properties Managed' },
  { value: 98, suffix: '%', label: 'Owner Satisfaction' },
  { value: 15, suffix: '%', label: 'Simple Flat Fee' },
  { value: 24, suffix: '/7', label: 'Support Available' },
]

export default function StatsSection() {
  return (
    <section className="bg-slate-dark py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">
            Numbers That <span className="text-coral">Speak</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto font-light">
            We let our results do the talking. Here&apos;s what sets us apart.
          </p>
        </motion.div>

        <StatsGrid stats={stats} dark />
      </div>
    </section>
  )
}
