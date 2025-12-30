'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  DollarSign,
  Shield,
  UserCheck,
  TrendingUp,
  Headphones,
  MapPin,
  ArrowRight,
} from 'lucide-react'
import { SectionHeader } from '@/components/ui'

const services = [
  {
    icon: DollarSign,
    title: 'All-Inclusive 15% Fee',
    description:
      'One transparent rate—no add-ons, setup charges, or hidden costs. What you see is what you get.',
  },
  {
    icon: Shield,
    title: '24/7 Home Protection',
    description:
      'We install and monitor Minut smart noise sensors to safeguard your home around the clock.',
  },
  {
    icon: UserCheck,
    title: 'Personal Guest Vetting',
    description:
      'Every booking is carefully vetted to prevent party risks and fraud before guests arrive.',
  },
  {
    icon: TrendingUp,
    title: 'Smart Dynamic Pricing',
    description:
      'We adjust your prices across all booking sites to help you earn more year-round.',
  },
  {
    icon: Headphones,
    title: '24/7 Owner & Guest Support',
    description:
      'Real people, ready whenever you or your guests need help—day or night.',
  },
  {
    icon: MapPin,
    title: 'Deep Local Expertise',
    description:
      'We know the neighborhoods, seasonality, and guest preferences that drive performance.',
  },
]

export default function ServicesSection() {
  return (
    <section id="services" className="bg-cream py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          badge="Expert Services"
          title="Why Choose"
          highlight="Latch & Lodge?"
          description="We combine local expertise with modern technology to maximize your rental income while protecting your property."
        />

        {/* Services Grid */}
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group bg-white p-8 rounded-2xl border border-sage/20 hover:border-coral/30 transition-colors duration-300"
            >
              <div className="w-12 h-12 bg-coral/10 rounded-xl flex items-center justify-center mb-5">
                <service.icon className="w-6 h-6 text-coral" />
              </div>
              <h3 className="text-lg font-serif mb-3 text-slate-dark">
                {service.title}
              </h3>
              <p className="text-slate text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 text-center"
        >
          <Link
            href="/contact-us"
            className="group inline-flex items-center gap-2.5 px-6 py-3 bg-coral text-white rounded-lg font-medium text-sm shadow-sm hover:bg-coral-dark hover:shadow-md transition-all duration-200"
          >
            Get Started Today
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" strokeWidth={2.5} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
