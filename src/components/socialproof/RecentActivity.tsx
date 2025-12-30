'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, MapPin, Clock, Users, Calendar, CheckCircle2 } from 'lucide-react'

interface Activity {
  id: string
  type: 'consultation' | 'signup' | 'property'
  name: string
  location: string
  time: string
}

const recentActivities: Activity[] = [
  { id: '1', type: 'consultation', name: 'Sarah M.', location: 'Traverse City', time: '2 minutes ago' },
  { id: '2', type: 'property', name: 'The Johnsons', location: 'Petoskey', time: '5 minutes ago' },
  { id: '3', type: 'signup', name: 'Michael R.', location: 'Charlevoix', time: '8 minutes ago' },
  { id: '4', type: 'consultation', name: 'Emily K.', location: 'Elk Rapids', time: '12 minutes ago' },
  { id: '5', type: 'property', name: 'David & Lisa', location: 'Leland', time: '15 minutes ago' },
  { id: '6', type: 'signup', name: 'Jennifer S.', location: 'Harbor Springs', time: '18 minutes ago' },
  { id: '7', type: 'consultation', name: 'Robert T.', location: 'Suttons Bay', time: '22 minutes ago' },
  { id: '8', type: 'property', name: 'The Williams', location: 'Traverse City', time: '28 minutes ago' },
]

const getActivityText = (activity: Activity) => {
  switch (activity.type) {
    case 'consultation':
      return 'scheduled a free consultation'
    case 'signup':
      return 'requested a property assessment'
    case 'property':
      return 'listed their property with us'
  }
}

const getActivityIcon = (type: Activity['type']) => {
  switch (type) {
    case 'consultation':
      return Calendar
    case 'signup':
      return Users
    case 'property':
      return CheckCircle2
  }
}

interface RecentActivityProps {
  showDelay?: number // ms before first popup
  interval?: number // ms between popups
}

export default function RecentActivity({ showDelay = 15000, interval = 30000 }: RecentActivityProps) {
  const [currentActivity, setCurrentActivity] = useState<Activity | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)
  const [activityIndex, setActivityIndex] = useState(0)

  useEffect(() => {
    // Don't show if user dismissed
    if (isDismissed) return

    // Initial delay
    const initialTimer = setTimeout(() => {
      showNextActivity()
    }, showDelay)

    return () => clearTimeout(initialTimer)
  }, [showDelay, isDismissed])

  useEffect(() => {
    if (!isVisible || isDismissed) return

    // Auto-hide after 5 seconds
    const hideTimer = setTimeout(() => {
      setIsVisible(false)
    }, 5000)

    return () => clearTimeout(hideTimer)
  }, [isVisible, isDismissed])

  useEffect(() => {
    if (isDismissed) return

    // Show next activity after interval
    const intervalTimer = setInterval(() => {
      showNextActivity()
    }, interval)

    return () => clearInterval(intervalTimer)
  }, [interval, activityIndex, isDismissed])

  const showNextActivity = () => {
    const nextIndex = (activityIndex + 1) % recentActivities.length
    setActivityIndex(nextIndex)
    setCurrentActivity(recentActivities[nextIndex])
    setIsVisible(true)
  }

  const handleDismiss = () => {
    setIsDismissed(true)
    setIsVisible(false)
    // Store in session to not show again
    sessionStorage.setItem('socialProofDismissed', 'true')
  }

  // Check if dismissed in session storage on mount
  useEffect(() => {
    if (sessionStorage.getItem('socialProofDismissed')) {
      setIsDismissed(true)
    }
  }, [])

  if (!currentActivity) return null

  const Icon = getActivityIcon(currentActivity.type)

  return (
    <AnimatePresence>
      {isVisible && !isDismissed && (
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed bottom-24 left-4 z-30 max-w-sm"
        >
          <div className="bg-white rounded-xl shadow-xl border border-slate-light/20 p-4 flex items-start gap-3">
            {/* Icon */}
            <div className="w-10 h-10 bg-coral/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon className="w-5 h-5 text-coral" />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <p className="text-sm text-slate-dark">
                <span className="font-semibold">{currentActivity.name}</span>{' '}
                <span className="text-slate">{getActivityText(currentActivity)}</span>
              </p>
              <div className="flex items-center gap-3 mt-1 text-xs text-slate">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {currentActivity.location}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {currentActivity.time}
                </span>
              </div>
            </div>

            {/* Close */}
            <button
              onClick={handleDismiss}
              className="p-1 text-slate-light hover:text-slate transition-colors"
              aria-label="Dismiss"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
