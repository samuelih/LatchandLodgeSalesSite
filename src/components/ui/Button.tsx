'use client'

import { forwardRef } from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'
import { ArrowRight, Loader2 } from 'lucide-react'

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'ref'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'subtle'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
  showArrow?: boolean
  iconPosition?: 'left' | 'right'
  children: React.ReactNode
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      showArrow = false,
      iconPosition = 'right',
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'group inline-flex items-center justify-center gap-2.5 font-medium rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden'

    const variants = {
      primary:
        'bg-coral text-white hover:bg-coral-dark shadow-sm hover:shadow-md active:scale-[0.98]',
      secondary:
        'bg-slate-dark text-white hover:bg-slate shadow-sm hover:shadow-md active:scale-[0.98]',
      outline:
        'border-2 border-slate-dark/20 text-slate-dark bg-transparent hover:border-coral hover:text-coral active:scale-[0.98]',
      ghost:
        'text-slate-dark hover:bg-slate-dark/5 active:scale-[0.98]',
      subtle:
        'bg-coral/10 text-coral hover:bg-coral/20 active:scale-[0.98]',
    }

    const sizes = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-5 py-2.5 text-sm',
      lg: 'px-6 py-3 text-base',
    }

    const arrowVariants = {
      initial: { x: 0 },
      hover: { x: 4 },
    }

    const ArrowIcon = (
      <motion.span
        className="inline-flex"
        variants={arrowVariants}
        initial="initial"
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
      </motion.span>
    )

    return (
      <motion.button
        ref={ref}
        whileHover="hover"
        whileTap={{ scale: disabled ? 1 : 0.98 }}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Loading...</span>
          </>
        ) : (
          <>
            {showArrow && iconPosition === 'left' && ArrowIcon}
            {children}
            {showArrow && iconPosition === 'right' && ArrowIcon}
          </>
        )}
      </motion.button>
    )
  }
)

Button.displayName = 'Button'

export { Button }
