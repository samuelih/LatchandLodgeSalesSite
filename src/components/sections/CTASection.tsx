'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'

export default function CTASection() {
  return (
    <section className="bg-slate-dark py-20 lg:py-28">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-serif text-white mb-6"
        >
          Ready to get <span className="text-coral">started?</span>
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-lg text-white/70 mb-10 max-w-2xl mx-auto font-light"
        >
          Our team will answer all your questions. We ensure a quick response and are here to help you every step of the way.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/contact-us"
            className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-coral text-white rounded-full font-medium hover:bg-coral-dark transition-colors duration-300"
          >
            Book a Call
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href="tel:+13098855314"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 border border-white/30 text-white rounded-full font-medium hover:border-white/60 hover:bg-white/5 transition-all duration-300"
          >
            <Phone className="w-5 h-5" />
            (309) 885-5314
          </a>
        </motion.div>

        {/* Trust badge */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 text-white/40 text-sm"
        >
          Response time usually within 2 hours
        </motion.p>
      </div>
    </section>
  )
}
