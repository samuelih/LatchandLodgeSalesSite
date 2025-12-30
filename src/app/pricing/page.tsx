'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  ArrowRight,
  Check,
  X,
  Sparkles,
  Shield,
  TrendingUp,
  Headphones,
  Camera,
  BarChart3,
  Users,
  Home,
  Zap,
} from 'lucide-react'
import { SectionHeader, Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui'
import { CTASection } from '@/components/sections'

const includedFeatures = [
  { icon: Camera, text: 'Professional photography' },
  { icon: BarChart3, text: 'Dynamic pricing optimization' },
  { icon: Users, text: '24/7 guest communication' },
  { icon: Shield, text: 'Guest screening & vetting' },
  { icon: Home, text: 'Minut noise monitoring setup' },
  { icon: Headphones, text: 'Dedicated property manager' },
  { icon: TrendingUp, text: 'Multi-platform listing' },
  { icon: Zap, text: 'Cleaning coordination' },
]

const comparisonData = [
  { feature: 'Management Fee', us: '15% flat', others: '20-35%' },
  { feature: 'Setup Fees', us: 'None', others: '$500-2000' },
  { feature: 'Hidden Costs', us: 'None', others: 'Often' },
  { feature: 'Guest Vetting', us: 'Included', others: 'Extra fee' },
  { feature: 'Noise Monitoring', us: 'Included', others: 'Not offered' },
  { feature: '24/7 Support', us: 'Yes', others: 'Limited' },
  { feature: 'Local Expertise', us: 'Deep local roots', others: 'Generic' },
]

const faqs = [
  {
    question: 'What exactly does the 15% fee cover?',
    answer:
      'Our 15% fee covers everything: professional photography, listing creation, guest communication, booking management, dynamic pricing, cleaning coordination, 24/7 support, noise monitoring setup, and your dedicated property manager. There are no hidden fees or surprise charges.',
  },
  {
    question: 'Are there any upfront or setup costs?',
    answer:
      "No, we don't charge any setup fees. We believe in earning your trust first. Our success is tied to your success - we only earn when you earn.",
  },
  {
    question: 'How do you handle cleaning fees?',
    answer:
      "Cleaning fees are charged to guests and go directly to the cleaning company. We coordinate with trusted local cleaners but don't take a cut of cleaning fees.",
  },
  {
    question: 'What if I want to use my property sometimes?',
    answer:
      "Absolutely! It's your home. You can block off dates anytime through our owner portal. We'll ensure smooth transitions between your stays and guest bookings.",
  },
  {
    question: 'Is there a minimum contract length?',
    answer:
      "We offer flexible terms because we're confident in our service. While we recommend a 6-month minimum to see optimal results, we understand that every situation is unique.",
  },
  {
    question: 'How quickly can I start earning?',
    answer:
      'Most properties are live and accepting bookings within 7-10 days of signing up. Many owners see their first booking within the first two weeks.',
  },
]

export default function PricingPage() {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="bg-slate-dark py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-coral/10 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-coral/20 rounded-full text-coral text-sm mb-6"
            >
              <Sparkles className="w-4 h-4" />
              Simple & Transparent
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6"
            >
              One Simple <span className="text-coral">Fee</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-white/70"
            >
              No hidden costs. No surprise charges. Just straightforward pricing that aligns our success with yours.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Pricing Card */}
      <section className="bg-cream py-24 lg:py-32 -mt-12 relative z-10">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="bg-slate-dark p-8 md:p-12 text-center">
              <h2 className="text-2xl font-bold text-white mb-2">All-Inclusive Management</h2>
              <div className="flex items-baseline justify-center gap-2 mb-4">
                <span className="text-6xl md:text-7xl font-bold text-coral">15</span>
                <span className="text-3xl text-white">%</span>
              </div>
              <p className="text-white/60">of your rental income, that&apos;s it</p>
            </div>

            <div className="p-8 md:p-12">
              <h3 className="text-xl font-bold mb-6 text-center">Everything Included:</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {includedFeatures.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-cream transition-colors"
                  >
                    <div className="w-10 h-10 bg-coral/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-5 h-5 text-coral" />
                    </div>
                    <span className="text-slate-dark">{feature.text}</span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-10 text-center">
                <Link
                  href="/contact-us"
                  className="btn-primary group text-lg px-10 py-4"
                >
                  Get Started Today
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <p className="mt-4 text-slate text-sm">No setup fees. No long-term contracts required.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="bg-cream-light py-24 lg:py-32">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <SectionHeader
            badge="Compare"
            title="How We Stack Up"
            alignment="center"
            className="mb-12"
          />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-xl overflow-hidden"
          >
            <div className="grid grid-cols-3 bg-slate-dark text-white font-bold">
              <div className="p-4">Feature</div>
              <div className="p-4 text-center bg-coral">Latch & Lodge</div>
              <div className="p-4 text-center">Others</div>
            </div>

            {comparisonData.map((row, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`grid grid-cols-3 ${index % 2 === 0 ? 'bg-cream-light/50' : 'bg-white'}`}
              >
                <div className="p-4 font-medium">{row.feature}</div>
                <div className="p-4 text-center bg-coral/5">
                  <span className="text-coral font-semibold flex items-center justify-center gap-2">
                    <Check className="w-4 h-4" />
                    {row.us}
                  </span>
                </div>
                <div className="p-4 text-center text-slate">{row.others}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-cream py-24 lg:py-32">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <SectionHeader
            badge="FAQ"
            title="Common Questions"
            alignment="center"
            className="mb-12"
          />

          <Accordion type="single" collapsible className="bg-white rounded-2xl shadow-lg p-6">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <CTASection />
    </main>
  )
}
