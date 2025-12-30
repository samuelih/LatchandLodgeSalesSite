'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Sparkles } from 'lucide-react'

interface BadgeProps {
  children: React.ReactNode
  className?: string
  icon?: boolean
  variant?: 'default' | 'coral' | 'dark'
}

export function Badge({ children, className, icon = true, variant = 'default' }: BadgeProps) {
  const variants = {
    default: 'text-coral',
    coral: 'bg-coral/10 text-coral border border-coral/20',
    dark: 'bg-slate-dark/10 text-slate-dark border border-slate-dark/20',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className={cn(
        'inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider px-4 py-2 rounded-full',
        variants[variant],
        className
      )}
    >
      {icon && <Sparkles className="w-4 h-4" />}
      {children}
    </motion.div>
  )
}
