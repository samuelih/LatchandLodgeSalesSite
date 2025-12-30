'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  variant?: 'default' | 'dark' | 'glass'
}

export function Card({ children, className, hover = true, variant = 'default' }: CardProps) {
  const variants = {
    default: 'bg-white border border-slate-light/50 shadow-sm',
    dark: 'bg-slate text-white border-0',
    glass: 'bg-white/80 backdrop-blur-lg border border-white/50 shadow-xl',
  }

  return (
    <motion.div
      whileHover={hover ? { y: -8, scale: 1.01 } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={cn(
        'rounded-2xl p-6 transition-shadow duration-300',
        hover && 'cursor-pointer hover:shadow-2xl hover:shadow-slate-dark/10',
        variants[variant],
        className
      )}
    >
      {children}
    </motion.div>
  )
}

interface FeatureCardProps {
  icon: React.ReactNode
  title: string
  description: string
  className?: string
}

export function FeatureCard({ icon, title, description, className }: FeatureCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={cn(
        'group relative bg-slate p-8 rounded-2xl text-white overflow-hidden cursor-pointer',
        className
      )}
    >
      {/* Hover gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-coral/0 via-coral/0 to-coral/0 group-hover:from-coral/10 group-hover:via-coral/5 group-hover:to-transparent transition-all duration-500" />

      {/* Left accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-transparent group-hover:bg-coral transition-colors duration-300" />

      <div className="relative z-10">
        <div className="text-coral text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <h3 className="text-xl font-bold mb-3 group-hover:text-coral transition-colors duration-300">
          {title}
        </h3>
        <p className="text-white/70 leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  )
}
