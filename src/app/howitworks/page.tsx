'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  MessageSquare,
  ClipboardCheck,
  Camera,
  Rocket,
  Users,
  BarChart3,
  Shield,
  Headphones,
  CheckCircle2,
} from 'lucide-react'
import { SectionHeader, ProcessTimeline } from '@/components/ui'
import { CTASection } from '@/components/sections'

const steps = [
  {
    icon: <MessageSquare className="w-8 h-8" />,
    title: 'Initial Consultation',
    description:
      "We start with a conversation to understand your property, goals, and expectations. It's completely free and no-obligation.",
  },
  {
    icon: <ClipboardCheck className="w-8 h-8" />,
    title: 'Property Assessment',
    description:
      'We evaluate your home to ensure it meets our quality standards and identify opportunities to maximize its rental potential.',
  },
  {
    icon: <Camera className="w-8 h-8" />,
    title: 'Professional Setup',
    description:
      'Our team handles professional photography, listing creation, and smart home technology installation including noise monitoring.',
  },
  {
    icon: <Rocket className="w-8 h-8" />,
    title: 'Launch & Optimize',
    description:
      'We publish your listing across all major platforms with dynamic pricing and start accepting bookings immediately.',
  },
]

const managementFeatures = [
  {
    icon: Users,
    title: 'Guest Communication',
    description: 'We handle all inquiries, bookings, and guest support around the clock.',
  },
  {
    icon: BarChart3,
    title: 'Revenue Optimization',
    description: 'Dynamic pricing algorithms ensure you get the best rates year-round.',
  },
  {
    icon: Shield,
    title: 'Property Protection',
    description: '24/7 noise monitoring and thorough guest vetting protect your investment.',
  },
  {
    icon: Headphones,
    title: 'Ongoing Support',
    description: 'Direct access to your dedicated property manager whenever you need.',
  },
]

export default function HowItWorksPage() {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="bg-slate-dark py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 -left-1/4 w-[500px] h-[500px] bg-coral/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-coral/5 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-white/80 text-sm mb-6"
            >
              <span className="w-2 h-2 bg-coral rounded-full" />
              Simple 4-Step Process
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6"
            >
              How It <span className="text-coral">Works</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-white/70 mb-10"
            >
              From consultation to your first booking, we make the entire process seamless and stress-free.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="bg-cream py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeader
            badge="The Process"
            title="Getting Started is"
            highlight="Easy"
            alignment="center"
            className="mb-16"
          />

          <ProcessTimeline steps={steps} />
        </div>
      </section>

      {/* What We Handle */}
      <section className="bg-cream-light py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <SectionHeader
                badge="Full Service"
                title="What We Handle"
                highlight="For You"
                description="Once you're set up, we take care of everything so you can sit back and enjoy passive income."
              />

              <div className="mt-8 space-y-4">
                {[
                  'Guest communication & support',
                  'Check-in/check-out coordination',
                  'Cleaning & maintenance scheduling',
                  'Revenue tracking & reporting',
                  'Listing optimization',
                  'Emergency response',
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-coral flex-shrink-0" />
                    <span className="text-slate-dark">{item}</span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="mt-10"
              >
                <Link
                  href="/contact-us"
                  className="btn-primary group"
                >
                  Start Your Journey
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              {managementFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="w-12 h-12 bg-coral/10 rounded-xl flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-coral" />
                  </div>
                  <h3 className="font-bold text-slate-dark mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate">{feature.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline Visual */}
      <section className="bg-slate-dark py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-coral/5 rounded-full blur-[150px]" />
        </div>

        <div className="max-w-4xl mx-auto px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
              Your First Month <span className="text-coral">Timeline</span>
            </h2>
            <p className="text-white/60">Here&apos;s what to expect in your first 30 days</p>
          </div>

          <div className="space-y-8">
            {[
              { day: 'Day 1-3', title: 'Onboarding Call', desc: 'Initial consultation and property walkthrough' },
              { day: 'Day 4-7', title: 'Setup Phase', desc: 'Professional photos, listing creation, smart tech installation' },
              { day: 'Day 8-14', title: 'Go Live', desc: 'Listings published across all major platforms' },
              { day: 'Day 15-30', title: 'First Bookings', desc: 'Start receiving and hosting your first guests' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-6"
              >
                <div className="w-24 flex-shrink-0">
                  <span className="text-coral font-bold">{item.day}</span>
                </div>
                <div className="flex-1 bg-white/5 p-6 rounded-xl border border-white/10">
                  <h3 className="text-white font-bold mb-1">{item.title}</h3>
                  <p className="text-white/60">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  )
}
