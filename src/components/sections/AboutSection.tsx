'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { SectionHeader } from '@/components/ui'

const features = [
  'Transparent 15% management fee',
  '24/7 guest & owner support',
  'Local Northern Michigan expertise',
  'Smart pricing across all platforms',
]

export default function AboutSection() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden">
              <div className="aspect-[4/3] relative">
                <Image
                  src="/images/scenic-road.jpg"
                  alt="Scenic Northern Michigan road"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionHeader
              badge="About Us"
              title="Local Roots."
              highlight="Smarter Renting."
              description="At Latch & Lodge, we know this area — the busy summers, the quiet winters, and everything in between. We started here to help local homeowners get the most from their properties without losing peace of mind."
            />

            {/* Features List */}
            <div className="mt-8 space-y-3">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                  className="flex items-center gap-3"
                >
                  <Check className="w-5 h-5 text-coral flex-shrink-0" />
                  <span className="text-slate-dark">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-10"
            >
              <Link
                href="/about-us"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-slate-dark text-white rounded-full font-medium hover:bg-slate transition-colors duration-300"
              >
                Learn More About Us
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
