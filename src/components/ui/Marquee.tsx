'use client'

import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

interface MarqueeProps {
  children: React.ReactNode
  className?: string
  pauseOnHover?: boolean
  direction?: 'left' | 'right'
  speed?: 'slow' | 'normal' | 'fast'
  fade?: boolean
}

export function Marquee({
  children,
  className,
  pauseOnHover = true,
  direction = 'left',
  speed = 'normal',
  fade = true,
}: MarqueeProps) {
  const speedMap = {
    slow: '60s',
    normal: '40s',
    fast: '20s',
  }

  return (
    <div
      className={cn(
        'relative flex overflow-hidden group',
        fade && 'mask-gradient',
        className
      )}
      style={
        fade
          ? {
              maskImage:
                'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
            }
          : undefined
      }
    >
      <motion.div
        className={cn(
          'flex shrink-0 gap-8',
          pauseOnHover && 'group-hover:[animation-play-state:paused]'
        )}
        animate={{
          x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: 'loop',
            duration: parseInt(speedMap[speed]),
            ease: 'linear',
          },
        }}
      >
        {children}
        {children}
      </motion.div>
    </div>
  )
}

interface MarqueeItemProps {
  children: React.ReactNode
  className?: string
}

export function MarqueeItem({ children, className }: MarqueeItemProps) {
  return (
    <div className={cn('flex items-center gap-2 shrink-0', className)}>
      {children}
    </div>
  )
}
