'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  Heart,
  Shield,
  Users,
  Target,
  Award,
  MapPin,
  Lightbulb,
  Handshake,
} from 'lucide-react'
import { SectionHeader, StatsGrid } from '@/components/ui'
import { CTASection } from '@/components/sections'

const values = [
  {
    icon: Heart,
    title: 'Customer First',
    description:
      "Your success is our success. We prioritize your needs and treat your property like it's our own.",
  },
  {
    icon: Shield,
    title: 'Trust & Transparency',
    description:
      'No hidden fees, no surprises. We believe in honest communication and building lasting relationships.',
  },
  {
    icon: Lightbulb,
    title: 'Local Expertise',
    description:
      'Deep roots in Northern Michigan give us insights that out-of-town managers simply can\'t match.',
  },
  {
    icon: Handshake,
    title: 'Partnership Mindset',
    description:
      "We're not just service providers—we're partners invested in maximizing your property's potential.",
  },
]

const stats = [
  { value: 50, suffix: '+', label: 'Properties Managed' },
  { value: 98, suffix: '%', label: 'Owner Satisfaction' },
  { value: 5, suffix: '', prefix: '', label: 'Star Average Rating' },
  { value: 3, suffix: '+', label: 'Years Experience' },
]

const team = [
  {
    name: 'The Founders',
    role: 'Property Management Experts',
    description:
      'Local Northern Michigan residents with a passion for hospitality and a commitment to excellence.',
  },
]

export default function AboutUsPage() {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="bg-slate-dark py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-coral/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-coral/5 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-white/80 text-sm mb-6"
              >
                <MapPin className="w-4 h-4 text-coral" />
                Northern Michigan Based
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6"
              >
                Local Roots.{' '}
                <span className="text-coral">Smarter Renting.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg md:text-xl text-white/70 mb-8"
              >
                We know this area—the busy summers, the quiet winters, and everything in between. We started here to help local homeowners get the most from their properties without losing peace of mind.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Link href="/contact-us" className="btn-primary group">
                  Work With Us
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative hidden lg:block"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <div className="aspect-[4/3] relative">
                  <Image
                    src="/images/scenic-road.jpg"
                    alt="Northern Michigan landscape"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-coral/10 rounded-xl flex items-center justify-center">
                    <Award className="w-7 h-7 text-coral" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-dark">Top Rated</p>
                    <p className="text-slate text-sm">Property Manager</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-cream py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <StatsGrid stats={stats} />
        </div>
      </section>

      {/* Our Story */}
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
                badge="Our Story"
                title="Why We Started"
                highlight="Latch & Lodge"
              />
              <div className="mt-6 space-y-4 text-slate">
                <p>
                  We saw too many homeowners struggling with property management companies that charged high fees, provided poor communication, and treated properties like numbers on a spreadsheet.
                </p>
                <p>
                  As Northern Michigan locals ourselves, we knew there had to be a better way. We built Latch & Lodge on the principles of transparency, local expertise, and genuine partnership with homeowners.
                </p>
                <p>
                  Today, we manage properties across the region with the same care and attention we&apos;d give our own homes. Our priority is your success—not commissions.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="bg-slate-dark rounded-3xl p-8 md:p-12 text-white">
                <Target className="w-12 h-12 text-coral mb-6" />
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-white/70 text-lg leading-relaxed">
                  To empower Northern Michigan homeowners to maximize their rental income while maintaining complete peace of mind, through transparent pricing, local expertise, and exceptional service.
                </p>
              </div>
              <div className="absolute -z-10 -bottom-4 -right-4 w-full h-full border-2 border-coral/30 rounded-3xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-cream py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeader
            badge="Our Values"
            title="What Drives"
            highlight="Us"
            alignment="center"
            className="mb-16"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow text-center"
              >
                <div className="w-16 h-16 bg-coral/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-coral" />
                </div>
                <h3 className="text-xl font-bold text-slate-dark mb-3">{value.title}</h3>
                <p className="text-slate">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-slate-dark py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-coral/5 rounded-full blur-[150px]" />
        </div>

        <div className="max-w-4xl mx-auto px-6 lg:px-8 relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mb-6">
              Ready to Experience the{' '}
              <span className="text-coral">Difference?</span>
            </h2>
            <p className="text-white/70 text-lg mb-10 max-w-2xl mx-auto">
              Join dozens of satisfied homeowners who trust Latch & Lodge with their properties. Let&apos;s discuss how we can help you maximize your rental income.
            </p>
            <Link href="/contact-us" className="btn-primary group text-lg px-10 py-4">
              Get Started Today
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      <CTASection />
    </main>
  )
}
