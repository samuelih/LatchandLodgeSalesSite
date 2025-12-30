'use client'

import { motion } from 'framer-motion'
import { SectionHeader, TestimonialCard, FeaturedTestimonial } from '@/components/ui'

const testimonials = [
  {
    quote:
      "Latch & Lodge has transformed how I manage my vacation rental. Their team is responsive, professional, and truly cares about my property.",
    author: 'Sarah M.',
    location: 'Traverse City',
    rating: 5,
  },
  {
    quote:
      "The 15% flat fee with no hidden costs was a game-changer. I know exactly what I'm paying for and the service has been exceptional.",
    author: 'Michael R.',
    location: 'Elk Rapids',
    rating: 5,
  },
  {
    quote:
      "Their local expertise really shows. They understand the seasonal patterns and price my property perfectly throughout the year.",
    author: 'Jennifer L.',
    location: 'Petoskey',
    rating: 5,
  },
]

const featuredTestimonial = {
  quote:
    "After trying three different property management companies, Latch & Lodge finally gave me the peace of mind I was looking for. Their guest screening is thorough, their communication is excellent, and my property has never earned more.",
  author: 'David K.',
  role: 'Property Owner since 2023',
}

export default function TestimonialsSection() {
  return (
    <section className="bg-cream-light py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          badge="Testimonials"
          title="What Our"
          highlight="Homeowners Say"
          alignment="center"
          className="mb-16"
        />

        {/* Featured Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <FeaturedTestimonial {...featuredTestimonial} />
        </motion.div>

        {/* Testimonial Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <TestimonialCard {...testimonial} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
