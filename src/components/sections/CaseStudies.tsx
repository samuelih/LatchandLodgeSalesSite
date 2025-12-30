'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  TrendingUp,
  Calendar,
  DollarSign,
  Star,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Home,
  Users,
} from 'lucide-react'
import { SectionHeader } from '@/components/ui'

const caseStudies = [
  {
    id: 1,
    title: 'Lakefront Paradise',
    location: 'Traverse City, MI',
    propertyType: '4 BR Lakefront Home',
    image: '/images/hero-cabin.jpg',
    beforeRevenue: 28000,
    afterRevenue: 52000,
    occupancyBefore: 45,
    occupancyAfter: 78,
    rating: 4.9,
    reviews: 47,
    quote: "Latch & Lodge transformed our vacation home into a profitable investment. Their attention to detail and guest communication is exceptional.",
    owner: 'Sarah & Michael T.',
    improvements: [
      'Professional photography',
      'Dynamic pricing strategy',
      'Enhanced listing descriptions',
      'Guest experience upgrades',
    ],
    timeline: '6 months',
  },
  {
    id: 2,
    title: 'Mountain View Retreat',
    location: 'Petoskey, MI',
    propertyType: '3 BR Cabin',
    image: '/images/scenic-road.jpg',
    beforeRevenue: 18000,
    afterRevenue: 38000,
    occupancyBefore: 35,
    occupancyAfter: 72,
    rating: 5.0,
    reviews: 32,
    quote: "We were hesitant about vacation rentals, but Latch & Lodge made it seamless. Our revenue more than doubled in the first year.",
    owner: 'The Johnson Family',
    improvements: [
      'Complete property staging',
      'Smart home integration',
      'Multi-platform listing',
      'Seasonal marketing campaigns',
    ],
    timeline: '8 months',
  },
  {
    id: 3,
    title: 'Downtown Charm',
    location: 'Charlevoix, MI',
    propertyType: '2 BR Townhouse',
    image: '/images/hero-cabin.jpg',
    beforeRevenue: 12000,
    afterRevenue: 29000,
    occupancyBefore: 40,
    occupancyAfter: 85,
    rating: 4.8,
    reviews: 58,
    quote: "The team handles everything professionally. We just sit back and watch the bookings come in. Best decision we ever made.",
    owner: 'Jennifer R.',
    improvements: [
      'Interior updates',
      'Competitive analysis',
      'Review generation strategy',
      'Local experience packages',
    ],
    timeline: '4 months',
  },
]

export default function CaseStudies() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeStudy = caseStudies[activeIndex]

  const revenueIncrease = Math.round(
    ((activeStudy.afterRevenue - activeStudy.beforeRevenue) / activeStudy.beforeRevenue) * 100
  )
  const occupancyIncrease = activeStudy.occupancyAfter - activeStudy.occupancyBefore

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % caseStudies.length)
  }

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + caseStudies.length) % caseStudies.length)
  }

  return (
    <section className="py-24 lg:py-32 bg-cream-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          badge="Success Stories"
          title="Real Results from"
          highlight="Real Owners"
          description="See how we've helped property owners maximize their rental income with our comprehensive management approach."
          alignment="center"
          className="mb-16"
        />

        <div className="relative">
          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-12 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-cream transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-slate-dark" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-12 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-cream transition-colors"
          >
            <ChevronRight className="w-6 h-6 text-slate-dark" />
          </button>

          {/* Case Study Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStudy.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl shadow-xl overflow-hidden"
            >
              <div className="grid lg:grid-cols-2">
                {/* Image Side */}
                <div className="relative h-64 lg:h-auto lg:min-h-[500px]">
                  <Image
                    src={activeStudy.image}
                    alt={activeStudy.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                  {/* Property Info Overlay */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-2xl font-bold text-white mb-2">{activeStudy.title}</h3>
                    <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {activeStudy.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Home className="w-4 h-4" />
                        {activeStudy.propertyType}
                      </span>
                    </div>
                  </div>

                  {/* Rating Badge */}
                  <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm rounded-lg px-3 py-2 flex items-center gap-2">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="font-bold text-slate-dark">{activeStudy.rating}</span>
                    <span className="text-slate text-sm">({activeStudy.reviews} reviews)</span>
                  </div>
                </div>

                {/* Content Side */}
                <div className="p-8 lg:p-12">
                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="bg-green-500/10 rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <DollarSign className="w-5 h-5 text-green-600" />
                        <span className="text-sm text-slate">Annual Revenue</span>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-slate-dark">
                          ${activeStudy.afterRevenue.toLocaleString()}
                        </span>
                        <span className="text-green-600 text-sm font-medium flex items-center">
                          <TrendingUp className="w-4 h-4 mr-1" />
                          +{revenueIncrease}%
                        </span>
                      </div>
                      <p className="text-xs text-slate mt-1">
                        From ${activeStudy.beforeRevenue.toLocaleString()}
                      </p>
                    </div>

                    <div className="bg-coral/10 rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar className="w-5 h-5 text-coral" />
                        <span className="text-sm text-slate">Occupancy Rate</span>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-slate-dark">
                          {activeStudy.occupancyAfter}%
                        </span>
                        <span className="text-coral text-sm font-medium">
                          +{occupancyIncrease}%
                        </span>
                      </div>
                      <p className="text-xs text-slate mt-1">
                        From {activeStudy.occupancyBefore}%
                      </p>
                    </div>
                  </div>

                  {/* Quote */}
                  <blockquote className="relative mb-8">
                    <div className="text-4xl text-coral/20 absolute -top-2 -left-2">"</div>
                    <p className="text-slate-dark italic pl-6 pr-4">
                      {activeStudy.quote}
                    </p>
                    <footer className="mt-4 pl-6 flex items-center gap-3">
                      <div className="w-10 h-10 bg-coral/10 rounded-full flex items-center justify-center">
                        <Users className="w-5 h-5 text-coral" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-dark">{activeStudy.owner}</p>
                        <p className="text-sm text-slate">Property Owner</p>
                      </div>
                    </footer>
                  </blockquote>

                  {/* Improvements */}
                  <div className="mb-8">
                    <h4 className="font-semibold text-slate-dark mb-3">Key Improvements</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {activeStudy.improvements.map((improvement, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2 text-sm text-slate"
                        >
                          <div className="w-1.5 h-1.5 bg-coral rounded-full" />
                          {improvement}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Timeline & CTA */}
                  <div className="flex items-center justify-between pt-6 border-t border-slate-light/30">
                    <div className="text-sm text-slate">
                      Results achieved in <span className="font-semibold text-slate-dark">{activeStudy.timeline}</span>
                    </div>
                    <Link
                      href="/contact-us"
                      className="inline-flex items-center gap-2 text-coral font-semibold hover:gap-3 transition-all"
                    >
                      Get Similar Results
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots Navigation */}
          <div className="flex justify-center gap-2 mt-8">
            {caseStudies.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === activeIndex ? 'bg-coral w-8' : 'bg-slate-light/50 hover:bg-slate-light'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-16"
        >
          <p className="text-slate mb-4">Ready to write your own success story?</p>
          <Link
            href="/calculator"
            className="btn-primary inline-flex"
          >
            Calculate Your Potential Revenue
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
