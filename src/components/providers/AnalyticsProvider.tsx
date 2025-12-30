'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import {
  trackPageView,
  initScrollTracking,
  initTimeTracking,
} from '@/lib/analytics'

interface AnalyticsProviderProps {
  children: React.ReactNode
}

export default function AnalyticsProvider({ children }: AnalyticsProviderProps) {
  const pathname = usePathname()
  const isInitialized = useRef(false)

  // Track page views on route change
  useEffect(() => {
    trackPageView({
      path: pathname,
      title: document.title,
      referrer: document.referrer,
    })
  }, [pathname])

  // Initialize scroll and time tracking
  useEffect(() => {
    if (isInitialized.current) return
    isInitialized.current = true

    const cleanupScroll = initScrollTracking()
    const cleanupTime = initTimeTracking()

    return () => {
      cleanupScroll()
      cleanupTime()
    }
  }, [])

  return <>{children}</>
}
