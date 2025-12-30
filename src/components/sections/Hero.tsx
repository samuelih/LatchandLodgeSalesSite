'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Star, Check } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-slate-dark overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-cabin.jpg"
          alt="Northern Michigan vacation property"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-dark via-slate-dark/95 to-slate-dark/80" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="w-full pt-24 pb-16 px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left Column - Text */}
              <div className="text-center lg:text-left">
                {/* Tagline */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-coral font-medium tracking-wide text-sm uppercase mb-6"
                >
                  Local Roots. Smarter Renting.
                </motion.p>

                {/* Headline */}
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif text-white leading-[1.1] mb-6"
                >
                  Rent out your home{' '}
                  <span className="text-coral">safely</span>
                </motion.h1>

                {/* Subheadline */}
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-lg lg:text-xl text-white/70 mb-10 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed"
                >
                  We handle everything from marketing and guest screening to home protection — so you don&apos;t have to.
                </motion.p>

                {/* CTAs */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                >
                  <Link
                    href="/contact-us"
                    className="group px-6 py-3 bg-coral text-white rounded-lg font-medium text-sm flex items-center justify-center gap-2.5 hover:bg-coral-dark shadow-sm hover:shadow-md transition-all duration-200"
                  >
                    Get Started
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" strokeWidth={2.5} />
                  </Link>
                  <Link
                    href="/calculator"
                    className="px-6 py-3 bg-white/10 backdrop-blur-sm border-2 border-white/20 text-white rounded-lg font-medium text-sm flex items-center justify-center gap-2.5 hover:border-white/40 hover:bg-white/15 transition-all duration-200"
                  >
                    Calculate Earnings
                  </Link>
                </motion.div>

                {/* Trust indicators */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="mt-12 pt-8 border-t border-white/10"
                >
                  <div className="flex flex-wrap items-center gap-8 justify-center lg:justify-start">
                    <div className="flex items-center gap-2">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        ))}
                      </div>
                      <span className="text-white/60 text-sm">5.0 Rating</span>
                    </div>
                    <div className="text-white/60 text-sm">
                      50+ Properties Managed
                    </div>
                  </div>

                  {/* Quick benefits */}
                  <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 justify-center lg:justify-start">
                    {['No hidden fees', '15% flat rate', 'Local experts'].map((benefit) => (
                      <div
                        key={benefit}
                        className="flex items-center gap-2 text-white/50 text-sm"
                      >
                        <Check className="w-4 h-4 text-coral" />
                        {benefit}
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Right Column - Featured Property Card */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="relative hidden lg:block"
              >
                <div className="relative">
                  {/* Main Image */}
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                    <div className="aspect-[4/3] relative">
                      <Image
                        src="/images/hero-cabin.jpg"
                        alt="Beautiful vacation rental property"
                        fill
                        className="object-cover"
                        priority
                      />
                    </div>

                    {/* Revenue overlay */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6">
                      <div className="flex items-end justify-between">
                        <div>
                          <p className="text-white/70 text-sm mb-1">Average Annual Revenue</p>
                          <p className="text-3xl font-serif text-white">$45,000+</p>
                        </div>
                        <div className="text-right">
                          <p className="text-green-400 text-sm font-medium">+23%</p>
                          <p className="text-white/50 text-xs">vs. self-managed</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Decorative element */}
                  <div className="absolute -z-10 -bottom-4 -right-4 w-full h-full rounded-2xl border border-coral/30" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-6 h-10 rounded-full border border-white/30 flex justify-center pt-2"
        >
          <motion.div
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-2 bg-white rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
