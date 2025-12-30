'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Gift, Mail, ArrowRight, Sparkles } from 'lucide-react'

interface ExitIntentProps {
  delay?: number // ms to wait before enabling
}

export default function ExitIntent({ delay = 5000 }: ExitIntentProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isEnabled, setIsEnabled] = useState(false)

  const handleClose = useCallback(() => {
    setIsVisible(false)
    // Set cookie to not show again this session
    sessionStorage.setItem('exitIntentShown', 'true')
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      // Would send to API
      setIsSubmitted(true)
      setTimeout(() => {
        handleClose()
      }, 3000)
    }
  }

  useEffect(() => {
    // Check if already shown this session
    if (sessionStorage.getItem('exitIntentShown')) {
      return
    }

    // Enable after delay
    const enableTimer = setTimeout(() => {
      setIsEnabled(true)
    }, delay)

    return () => clearTimeout(enableTimer)
  }, [delay])

  useEffect(() => {
    if (!isEnabled) return

    const handleMouseLeave = (e: MouseEvent) => {
      // Only trigger when mouse leaves through top of viewport
      if (e.clientY < 10 && !sessionStorage.getItem('exitIntentShown')) {
        setIsVisible(true)
      }
    }

    // Mobile: detect rapid scroll up (simulating "leaving")
    let lastScrollY = window.scrollY
    let scrollVelocity = 0

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      scrollVelocity = lastScrollY - currentScrollY

      // If scrolling up rapidly at top of page
      if (scrollVelocity > 50 && currentScrollY < 200 && !sessionStorage.getItem('exitIntentShown')) {
        setIsVisible(true)
      }

      lastScrollY = currentScrollY
    }

    document.addEventListener('mouseleave', handleMouseLeave)
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [isEnabled])

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-lg bg-white rounded-3xl shadow-2xl z-50 overflow-hidden"
          >
            {/* Close button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-2 text-slate hover:text-coral transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Decorative gradient */}
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-coral/10 to-transparent" />

            <div className="relative p-8 md:p-10">
              {!isSubmitted ? (
                <>
                  {/* Icon */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring' }}
                    className="w-20 h-20 bg-coral/10 rounded-2xl flex items-center justify-center mx-auto mb-6"
                  >
                    <Gift className="w-10 h-10 text-coral" />
                  </motion.div>

                  {/* Content */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-center"
                  >
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-dark mb-3">
                      Wait! Before You Go...
                    </h2>
                    <p className="text-slate mb-6">
                      Get a <span className="text-coral font-semibold">free property assessment</span> and
                      see how much your Northern Michigan property could earn.
                    </p>

                    {/* Benefits */}
                    <div className="flex flex-wrap justify-center gap-3 mb-6">
                      {['Free Analysis', 'No Obligation', 'Expert Insights'].map((benefit) => (
                        <span
                          key={benefit}
                          className="inline-flex items-center gap-1 px-3 py-1 bg-coral/10 rounded-full text-sm text-coral"
                        >
                          <Sparkles className="w-3 h-3" />
                          {benefit}
                        </span>
                      ))}
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-light" />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Enter your email"
                          className="w-full pl-12 pr-4 py-4 bg-cream rounded-xl border border-slate-light/30 focus:border-coral focus:outline-none transition-colors"
                          required
                        />
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="w-full btn-primary py-4 text-lg"
                      >
                        Get My Free Assessment
                        <ArrowRight className="w-5 h-5" />
                      </motion.button>
                    </form>

                    <p className="text-xs text-slate mt-4">
                      We respect your privacy. Unsubscribe at any time.
                    </p>
                  </motion.div>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <motion.svg
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5 }}
                      className="w-10 h-10 text-green-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <motion.path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </motion.svg>
                  </div>
                  <h2 className="text-2xl font-bold text-slate-dark mb-2">You're All Set!</h2>
                  <p className="text-slate">
                    Check your inbox for your free property assessment guide.
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
