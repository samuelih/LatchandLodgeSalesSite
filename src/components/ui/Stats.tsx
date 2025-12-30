'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { cn } from '@/lib/utils'

interface StatProps {
  value: number
  suffix?: string
  prefix?: string
  label: string
  duration?: number
}

function AnimatedNumber({ value, duration = 2 }: { value: number; duration?: number }) {
  const [displayValue, setDisplayValue] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    if (!isInView) return

    let startTime: number
    let animationFrame: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1)

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      setDisplayValue(Math.floor(easeOutQuart * value))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame)
      }
    }
  }, [isInView, value, duration])

  return <span ref={ref}>{displayValue.toLocaleString()}</span>
}

export function Stat({ value, suffix = '', prefix = '', label, duration = 2 }: StatProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="text-center"
    >
      <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-coral mb-2">
        {prefix}
        <AnimatedNumber value={value} duration={duration} />
        {suffix}
      </div>
      <p className="text-slate text-lg">{label}</p>
    </motion.div>
  )
}

interface StatsGridProps {
  stats: StatProps[]
  className?: string
  dark?: boolean
}

export function StatsGrid({ stats, className, dark = false }: StatsGridProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12',
        className
      )}
    >
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="text-center"
        >
          <div
            className={cn(
              'text-4xl md:text-5xl lg:text-6xl font-bold mb-2',
              dark ? 'text-white' : 'text-coral'
            )}
          >
            {stat.prefix}
            <AnimatedNumber value={stat.value} duration={stat.duration} />
            {stat.suffix}
          </div>
          <p className={cn('text-lg', dark ? 'text-white/70' : 'text-slate')}>
            {stat.label}
          </p>
        </motion.div>
      ))}
    </div>
  )
}
