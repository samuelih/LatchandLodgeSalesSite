'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  badge?: string
  title: string
  highlight?: string
  description?: string
  alignment?: 'left' | 'center'
  className?: string
  dark?: boolean
}

export function SectionHeader({
  badge,
  title,
  highlight,
  description,
  alignment = 'left',
  className,
  dark = false,
}: SectionHeaderProps) {
  const alignmentClasses = {
    left: 'text-left',
    center: 'text-center mx-auto',
  }

  return (
    <div className={cn('max-w-3xl', alignmentClasses[alignment], className)}>
      {badge && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-coral font-medium tracking-wide text-sm mb-3"
        >
          {badge}
        </motion.p>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className={cn(
          'text-3xl md:text-4xl font-serif mb-4',
          dark ? 'text-white' : 'text-slate-dark'
        )}
      >
        {title}
        {highlight && (
          <>
            {' '}
            <span className="text-coral">{highlight}</span>
          </>
        )}
      </motion.h2>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className={cn(
            'text-lg leading-relaxed font-light',
            dark ? 'text-white/70' : 'text-slate'
          )}
        >
          {description}
        </motion.p>
      )}
    </div>
  )
}
