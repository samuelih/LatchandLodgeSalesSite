'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Download,
  Mail,
  CheckCircle2,
  FileText,
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Calendar,
  Gift,
} from 'lucide-react'

interface LeadMagnet {
  id: string
  title: string
  description: string
  icon: typeof FileText
  fileName: string
  benefits: string[]
}

const leadMagnets: LeadMagnet[] = [
  {
    id: 'starter-guide',
    title: 'Vacation Rental Starter Guide',
    description: 'Everything you need to know to launch your Northern Michigan vacation rental business.',
    icon: BookOpen,
    fileName: 'vacation-rental-starter-guide.pdf',
    benefits: [
      'Step-by-step launch checklist',
      'Legal requirements & permits',
      'Pricing strategies that work',
      'Guest screening best practices',
    ],
  },
  {
    id: 'preparation-checklist',
    title: 'Property Preparation Checklist',
    description: 'A comprehensive checklist to ensure your property is guest-ready.',
    icon: ClipboardCheck,
    fileName: 'property-preparation-checklist.pdf',
    benefits: [
      '50+ items to check before listing',
      'Safety & compliance requirements',
      'Guest amenity suggestions',
      'Photo staging tips',
    ],
  },
  {
    id: 'pricing-calendar',
    title: 'Seasonal Pricing Calendar',
    description: 'A template to optimize your pricing throughout the year.',
    icon: Calendar,
    fileName: 'seasonal-pricing-calendar.pdf',
    benefits: [
      'Northern Michigan seasonal data',
      'Event-based pricing tips',
      'Competitor analysis template',
      'Revenue maximization strategies',
    ],
  },
  {
    id: 'guest-experience',
    title: 'Guest Experience Checklist',
    description: 'Create 5-star experiences that lead to glowing reviews.',
    icon: Gift,
    fileName: 'guest-experience-checklist.pdf',
    benefits: [
      'Welcome package ideas',
      'Local recommendations template',
      'Communication templates',
      'Review generation tips',
    ],
  },
]

interface LeadMagnetModalProps {
  magnetId: string
  isOpen: boolean
  onClose: () => void
}

export default function LeadMagnetModal({ magnetId, isOpen, onClose }: LeadMagnetModalProps) {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const magnet = leadMagnets.find((m) => m.id === magnetId)

  if (!magnet) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setIsSubmitted(true)

    // Trigger download after submission
    setTimeout(() => {
      // In production, this would be a real download URL
      const link = document.createElement('a')
      link.href = `/downloads/${magnet.fileName}`
      link.download = magnet.fileName
      link.click()
    }, 1000)
  }

  const Icon = magnet.icon

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[95%] max-w-2xl bg-white rounded-3xl shadow-2xl z-50 overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-slate hover:text-coral transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="grid md:grid-cols-5">
              {/* Left side - Info */}
              <div className="md:col-span-2 bg-slate-dark text-white p-8 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-coral/20 to-transparent" />
                <div className="relative">
                  <div className="w-16 h-16 bg-coral/20 rounded-2xl flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-coral" />
                  </div>
                  <h2 className="text-2xl font-bold mb-3">{magnet.title}</h2>
                  <p className="text-white/70 text-sm mb-6">{magnet.description}</p>

                  <h3 className="font-semibold mb-3 text-sm">What's Inside:</h3>
                  <ul className="space-y-2">
                    {magnet.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-white/80">
                        <CheckCircle2 className="w-4 h-4 text-coral mt-0.5 flex-shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right side - Form */}
              <div className="md:col-span-3 p-8">
                {!isSubmitted ? (
                  <>
                    <h3 className="text-xl font-bold text-slate-dark mb-2">
                      Get Your Free Download
                    </h3>
                    <p className="text-slate text-sm mb-6">
                      Enter your details below and we'll send you the download link instantly.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-medium text-slate-dark mb-1"
                        >
                          First Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="John"
                          className="w-full px-4 py-3 rounded-xl border border-slate-light/50 focus:border-coral focus:ring-2 focus:ring-coral/20 transition-all outline-none"
                          required
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-slate-dark mb-1"
                        >
                          Email Address
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-light" />
                          <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="john@example.com"
                            className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-light/50 focus:border-coral focus:ring-2 focus:ring-coral/20 transition-all outline-none"
                            required
                          />
                        </div>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full btn-primary py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Processing...
                          </>
                        ) : (
                          <>
                            <Download className="w-5 h-5" />
                            Download Now
                          </>
                        )}
                      </motion.button>
                    </form>

                    <p className="text-xs text-slate text-center mt-4">
                      We respect your privacy. Unsubscribe at any time.
                    </p>
                  </>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring' }}
                      >
                        <CheckCircle2 className="w-10 h-10 text-green-500" />
                      </motion.div>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-dark mb-2">
                      Download Starting!
                    </h3>
                    <p className="text-slate mb-6">
                      Your {magnet.title} is downloading now. Check your email for more resources!
                    </p>
                    <button
                      onClick={onClose}
                      className="text-coral font-semibold hover:underline"
                    >
                      Close
                    </button>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

// Export the lead magnets data for use in other components
export { leadMagnets }
export type { LeadMagnet }
