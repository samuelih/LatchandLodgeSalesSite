'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, TrendingUp, Shield, Clock } from 'lucide-react'
import RevenueCalculator from '@/components/tools/RevenueCalculator'

const benefits = [
  {
    icon: TrendingUp,
    title: 'Data-Driven Estimates',
    description: 'Based on actual Northern Michigan rental data',
  },
  {
    icon: Shield,
    title: 'No Obligation',
    description: 'Free estimate with no strings attached',
  },
  {
    icon: Clock,
    title: 'Instant Results',
    description: 'Get your estimate in under 2 minutes',
  },
]

export default function CalculatorPage() {
  return (
    <main className="pt-20 min-h-screen bg-cream">
      {/* Hero Section */}
      <section className="bg-slate-dark py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-coral/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-coral/5 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-6"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-coral/20 rounded-full text-coral text-sm mb-6"
              >
                <TrendingUp className="w-4 h-4" />
                Free Revenue Estimate
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6"
              >
                How Much Could Your Property{' '}
                <span className="text-coral">Earn?</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-lg md:text-xl text-white/70 mb-8"
              >
                Get a free, personalized rental income estimate for your Northern Michigan property in just 2 minutes.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="grid sm:grid-cols-3 gap-4"
              >
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="w-5 h-5 text-coral" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white text-sm">{benefit.title}</h3>
                      <p className="text-white/60 text-xs">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="hidden lg:block"
            >
              <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-coral/20 rounded-xl flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-coral" />
                    </div>
                    <div>
                      <p className="text-white/60 text-sm">Average Annual Revenue</p>
                      <p className="text-2xl font-bold text-white">$45,000+</p>
                    </div>
                  </div>
                  <div className="h-px bg-white/10" />
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-white/60 text-sm">Peak Season</p>
                      <p className="text-lg font-bold text-coral">$8,500/mo</p>
                    </div>
                    <div>
                      <p className="text-white/60 text-sm">Off Season</p>
                      <p className="text-lg font-bold text-white">$2,200/mo</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <RevenueCalculator />
        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-cream-light py-16">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-slate mb-4">
              Our estimates are based on real market data from Northern Michigan vacation rentals.
              Actual results may vary based on property condition, marketing, and market conditions.
            </p>
            <Link
              href="/contact-us"
              className="text-coral font-semibold hover:underline"
            >
              Want a more detailed analysis? Contact us for a free consultation.
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
