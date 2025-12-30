'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { Phone, ArrowRight, X } from 'lucide-react'

interface StickyCTAProps {
  showAfterScroll?: number // px scrolled before showing
}

export default function StickyCTA({ showAfterScroll = 500 }: StickyCTAProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)
  const [isFooterVisible, setIsFooterVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY
      const shouldShow = scrolled > showAfterScroll && !isDismissed

      // Check if footer is visible
      const footer = document.querySelector('footer')
      if (footer) {
        const footerRect = footer.getBoundingClientRect()
        setIsFooterVisible(footerRect.top < window.innerHeight)
      }

      setIsVisible(shouldShow)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [showAfterScroll, isDismissed])

  const handleDismiss = () => {
    setIsDismissed(true)
    setIsVisible(false)
  }

  return (
    <AnimatePresence>
      {isVisible && !isFooterVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed bottom-0 left-0 right-0 z-40 bg-slate-dark border-t border-white/10 shadow-2xl"
        >
          <div className="max-w-7xl mx-auto px-4 py-3">
            <div className="flex items-center justify-between gap-4">
              {/* Left: Value prop */}
              <div className="hidden md:flex items-center gap-3 text-white">
                <span className="text-coral font-bold">15% Flat Fee</span>
                <span className="text-white/40">|</span>
                <span className="text-white/70">No hidden costs. Maximum earnings.</span>
              </div>

              {/* Center/Right: CTAs */}
              <div className="flex items-center gap-3 flex-1 md:flex-none justify-end">
                {/* Phone - Mobile */}
                <a
                  href="tel:+13098855314"
                  className="md:hidden flex items-center gap-2 px-4 py-2 bg-white/10 rounded-lg text-white hover:bg-white/20 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span className="text-sm font-medium">Call</span>
                </a>

                {/* Phone - Desktop */}
                <a
                  href="tel:+13098855314"
                  className="hidden md:flex items-center gap-2 px-4 py-2 text-white/70 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">(309) 885-5314</span>
                </a>

                {/* CTA Button */}
                <Link
                  href="/contact-us"
                  className="flex items-center gap-2 px-5 py-2.5 bg-coral text-white rounded-lg font-semibold hover:bg-coral-dark transition-colors text-sm"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </Link>

                {/* Dismiss */}
                <button
                  onClick={handleDismiss}
                  className="p-2 text-white/40 hover:text-white transition-colors"
                  aria-label="Dismiss"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
