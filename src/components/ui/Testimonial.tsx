'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { cn } from '@/lib/utils'

interface TestimonialCardProps {
  quote: string
  author: string
  role?: string
  location?: string
  rating?: number
  image?: string
  className?: string
}

export function TestimonialCard({
  quote,
  author,
  role,
  location,
  rating = 5,
  image,
  className,
}: TestimonialCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={cn(
        'relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-shadow',
        className
      )}
    >
      {/* Quote icon */}
      <div className="absolute -top-4 -left-2 w-12 h-12 bg-coral rounded-xl flex items-center justify-center shadow-lg shadow-coral/30">
        <Quote className="w-6 h-6 text-white" />
      </div>

      {/* Rating */}
      <div className="flex gap-1 mb-4 pt-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              'w-5 h-5',
              i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-slate-light'
            )}
          />
        ))}
      </div>

      {/* Quote */}
      <p className="text-slate text-lg leading-relaxed mb-6 italic">
        &ldquo;{quote}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-4">
        {image ? (
          <img
            src={image}
            alt={author}
            className="w-12 h-12 rounded-full object-cover"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-coral/20 flex items-center justify-center text-coral font-bold text-lg">
            {author.charAt(0)}
          </div>
        )}
        <div>
          <p className="font-semibold text-slate-dark">{author}</p>
          {(role || location) && (
            <p className="text-sm text-slate">
              {role}
              {role && location && ' • '}
              {location}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  )
}

interface FeaturedTestimonialProps {
  quote: string
  author: string
  role?: string
  image?: string
  className?: string
}

export function FeaturedTestimonial({
  quote,
  author,
  role,
  image,
  className,
}: FeaturedTestimonialProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={cn(
        'relative bg-slate-dark text-white rounded-3xl p-8 md:p-12 overflow-hidden',
        className
      )}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-coral/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-coral/5 rounded-full blur-3xl" />

      {/* Large quote mark */}
      <Quote className="w-16 h-16 text-coral/30 mb-6" />

      {/* Quote */}
      <blockquote className="relative z-10 text-2xl md:text-3xl font-serif leading-relaxed mb-8">
        &ldquo;{quote}&rdquo;
      </blockquote>

      {/* Author */}
      <div className="relative z-10 flex items-center gap-4">
        {image ? (
          <img
            src={image}
            alt={author}
            className="w-14 h-14 rounded-full object-cover ring-2 ring-coral"
          />
        ) : (
          <div className="w-14 h-14 rounded-full bg-coral flex items-center justify-center text-white font-bold text-xl">
            {author.charAt(0)}
          </div>
        )}
        <div>
          <p className="font-bold text-lg">{author}</p>
          {role && <p className="text-white/60">{role}</p>}
        </div>
      </div>
    </motion.div>
  )
}
