'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ProcessStepProps {
  number: number
  title: string
  description: string
  isLast?: boolean
  className?: string
}

export function ProcessStep({
  number,
  title,
  description,
  isLast = false,
  className,
}: ProcessStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: number * 0.1 }}
      className={cn('relative flex gap-6', className)}
    >
      {/* Number and Line */}
      <div className="flex flex-col items-center">
        <motion.div
          whileHover={{ scale: 1.1 }}
          className="w-14 h-14 rounded-full bg-coral text-white flex items-center justify-center text-xl font-bold shadow-lg shadow-coral/30"
        >
          {number}
        </motion.div>
        {!isLast && (
          <div className="w-0.5 flex-1 bg-gradient-to-b from-coral to-slate-light my-4" />
        )}
      </div>

      {/* Content */}
      <div className="pb-12">
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-slate leading-relaxed">{description}</p>
      </div>
    </motion.div>
  )
}

interface HorizontalProcessStepProps {
  number: number
  title: string
  description: string
  icon?: React.ReactNode
  className?: string
}

export function HorizontalProcessStep({
  number,
  title,
  description,
  icon,
  className,
}: HorizontalProcessStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: number * 0.15 }}
      className={cn(
        'relative text-center group',
        className
      )}
    >
      {/* Number badge */}
      <motion.div
        whileHover={{ scale: 1.1, rotate: 5 }}
        className="relative mx-auto w-20 h-20 mb-6"
      >
        <div className="absolute inset-0 bg-coral/20 rounded-2xl rotate-6 group-hover:rotate-12 transition-transform" />
        <div className="absolute inset-0 bg-coral rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-coral/30">
          {icon || number}
        </div>
      </motion.div>

      <h3 className="text-xl font-bold mb-3 group-hover:text-coral transition-colors">
        {title}
      </h3>
      <p className="text-slate leading-relaxed">
        {description}
      </p>
    </motion.div>
  )
}

interface ProcessTimelineProps {
  steps: {
    title: string
    description: string
    icon?: React.ReactNode
  }[]
  className?: string
}

export function ProcessTimeline({ steps, className }: ProcessTimelineProps) {
  return (
    <div className={cn('relative', className)}>
      {/* Connecting line - hidden on mobile */}
      <div className="hidden md:block absolute top-10 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-coral/30 to-transparent" />

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 md:gap-6">
        {steps.map((step, index) => (
          <HorizontalProcessStep
            key={index}
            number={index + 1}
            title={step.title}
            description={step.description}
            icon={step.icon}
          />
        ))}
      </div>
    </div>
  )
}
