'use client'

import { motion } from 'framer-motion'
import { Home, Star, MapPin, Headphones, Shield, Award } from 'lucide-react'

const badges = [
  {
    icon: Home,
    value: '50+',
    label: 'Properties Managed',
  },
  {
    icon: Star,
    value: '5.0',
    label: 'Google Rating',
  },
  {
    icon: MapPin,
    value: '100%',
    label: 'Northern Michigan',
  },
  {
    icon: Headphones,
    value: '24/7',
    label: 'Support Available',
  },
]

interface TrustBadgesProps {
  variant?: 'horizontal' | 'grid'
  className?: string
}

export default function TrustBadges({ variant = 'horizontal', className = '' }: TrustBadgesProps) {
  if (variant === 'grid') {
    return (
      <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 ${className}`}>
        {badges.map((badge, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl p-4 shadow-sm border border-slate-light/20 text-center"
          >
            <div className="w-10 h-10 bg-coral/10 rounded-lg flex items-center justify-center mx-auto mb-2">
              <badge.icon className="w-5 h-5 text-coral" />
            </div>
            <p className="text-xl font-bold text-slate-dark">{badge.value}</p>
            <p className="text-xs text-slate">{badge.label}</p>
          </motion.div>
        ))}
      </div>
    )
  }

  return (
    <div className={`flex flex-wrap items-center justify-center gap-6 ${className}`}>
      {badges.map((badge, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          className="flex items-center gap-2"
        >
          <div className="w-8 h-8 bg-coral/10 rounded-lg flex items-center justify-center">
            <badge.icon className="w-4 h-4 text-coral" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-dark leading-none">{badge.value}</p>
            <p className="text-xs text-slate">{badge.label}</p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

// Floating version for hero sections
export function FloatingTrustBadge({ className = '' }: { className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className={`inline-flex items-center gap-4 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg ${className}`}
    >
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
        ))}
      </div>
      <span className="text-sm text-slate-dark">
        <span className="font-semibold">5.0</span> rating from property owners
      </span>
    </motion.div>
  )
}

// Minimal inline version
export function InlineTrustIndicator() {
  return (
    <div className="flex items-center gap-2 text-sm">
      <Shield className="w-4 h-4 text-green-500" />
      <span className="text-slate">Trusted by 50+ property owners</span>
      <div className="flex -space-x-1">
        {['A', 'B', 'C', 'D'].map((letter, i) => (
          <div
            key={i}
            className="w-6 h-6 rounded-full bg-coral text-white text-xs flex items-center justify-center border-2 border-white"
          >
            {letter}
          </div>
        ))}
      </div>
    </div>
  )
}
