// Analytics tracking utility
// This module provides a unified interface for tracking events across multiple platforms

interface AnalyticsEvent {
  category: string
  action: string
  label?: string
  value?: number
  properties?: Record<string, unknown>
}

interface PageViewEvent {
  path: string
  title: string
  referrer?: string
}

interface LeadEvent {
  source: string
  type: 'contact_form' | 'calculator' | 'newsletter' | 'lead_magnet' | 'chat'
  email?: string
  properties?: Record<string, unknown>
}

// Check if we're in a browser environment
const isBrowser = typeof window !== 'undefined'

// Track a custom event
export const trackEvent = (event: AnalyticsEvent): void => {
  if (!isBrowser) return

  // Google Analytics 4
  if (typeof window !== 'undefined' && 'gtag' in window) {
    (window as any).gtag('event', event.action, {
      event_category: event.category,
      event_label: event.label,
      value: event.value,
      ...event.properties,
    })
  }

  // Console logging for development
  if (process.env.NODE_ENV === 'development') {
    console.log('[Analytics Event]', event)
  }

  // Send to custom backend (optional)
  sendToBackend('event', event)
}

// Track page views
export const trackPageView = (event: PageViewEvent): void => {
  if (!isBrowser) return

  // Google Analytics 4
  if (typeof window !== 'undefined' && 'gtag' in window) {
    (window as any).gtag('event', 'page_view', {
      page_path: event.path,
      page_title: event.title,
      page_referrer: event.referrer,
    })
  }

  // Console logging for development
  if (process.env.NODE_ENV === 'development') {
    console.log('[Page View]', event)
  }
}

// Track lead generation events
export const trackLead = (event: LeadEvent): void => {
  if (!isBrowser) return

  // Google Analytics 4 conversion
  if (typeof window !== 'undefined' && 'gtag' in window) {
    (window as any).gtag('event', 'generate_lead', {
      event_category: 'Lead',
      event_label: event.source,
      lead_type: event.type,
      ...event.properties,
    })
  }

  // Console logging for development
  if (process.env.NODE_ENV === 'development') {
    console.log('[Lead Generated]', event)
  }

  // Send to custom backend
  sendToBackend('lead', event)
}

// Track scroll depth
export const trackScrollDepth = (percentage: number): void => {
  if (!isBrowser) return

  // Only track at specific milestones
  const milestones = [25, 50, 75, 100]
  if (!milestones.includes(percentage)) return

  trackEvent({
    category: 'Engagement',
    action: 'scroll_depth',
    label: `${percentage}%`,
    value: percentage,
  })
}

// Track time on page
export const trackTimeOnPage = (seconds: number): void => {
  if (!isBrowser) return

  trackEvent({
    category: 'Engagement',
    action: 'time_on_page',
    value: seconds,
  })
}

// Track CTA clicks
export const trackCTAClick = (ctaName: string, location: string): void => {
  trackEvent({
    category: 'CTA',
    action: 'click',
    label: ctaName,
    properties: { location },
  })
}

// Track form interactions
export const trackFormInteraction = (
  formName: string,
  action: 'start' | 'complete' | 'abandon' | 'error',
  properties?: Record<string, unknown>
): void => {
  trackEvent({
    category: 'Form',
    action: `form_${action}`,
    label: formName,
    properties,
  })
}

// Track calculator usage
export const trackCalculatorUsage = (
  step: string,
  properties?: Record<string, unknown>
): void => {
  trackEvent({
    category: 'Calculator',
    action: 'step_complete',
    label: step,
    properties,
  })
}

// Track exit intent
export const trackExitIntent = (shown: boolean, converted: boolean): void => {
  trackEvent({
    category: 'Exit Intent',
    action: shown ? (converted ? 'converted' : 'dismissed') : 'triggered',
    properties: { shown, converted },
  })
}

// Track chat interactions
export const trackChatInteraction = (
  action: 'opened' | 'message_sent' | 'closed',
  properties?: Record<string, unknown>
): void => {
  trackEvent({
    category: 'Chat',
    action,
    properties,
  })
}

// Track lead magnet downloads
export const trackLeadMagnetDownload = (magnetId: string, magnetTitle: string): void => {
  trackEvent({
    category: 'Lead Magnet',
    action: 'download',
    label: magnetTitle,
    properties: { magnetId },
  })

  trackLead({
    source: 'lead_magnet',
    type: 'lead_magnet',
    properties: { magnetId, magnetTitle },
  })
}

// Send data to custom backend
const sendToBackend = async (type: string, data: unknown): Promise<void> => {
  try {
    // In production, this would send to your analytics API
    // await fetch('/api/analytics', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ type, data, timestamp: new Date().toISOString() }),
    // })
  } catch (error) {
    // Silently fail - don't break the user experience for analytics
    console.error('[Analytics Error]', error)
  }
}

// Initialize scroll tracking
export const initScrollTracking = (): (() => void) => {
  if (!isBrowser) return () => {}

  const trackedMilestones = new Set<number>()

  const handleScroll = () => {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
    const scrollTop = window.scrollY
    const percentage = Math.round((scrollTop / scrollHeight) * 100)

    const milestones = [25, 50, 75, 100]
    for (const milestone of milestones) {
      if (percentage >= milestone && !trackedMilestones.has(milestone)) {
        trackedMilestones.add(milestone)
        trackScrollDepth(milestone)
      }
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true })
  return () => window.removeEventListener('scroll', handleScroll)
}

// Initialize time tracking
export const initTimeTracking = (): (() => void) => {
  if (!isBrowser) return () => {}

  const startTime = Date.now()
  const milestones = [30, 60, 120, 300] // seconds
  const trackedMilestones = new Set<number>()

  const checkTime = () => {
    const elapsed = Math.floor((Date.now() - startTime) / 1000)

    for (const milestone of milestones) {
      if (elapsed >= milestone && !trackedMilestones.has(milestone)) {
        trackedMilestones.add(milestone)
        trackTimeOnPage(milestone)
      }
    }
  }

  const interval = setInterval(checkTime, 5000)
  return () => clearInterval(interval)
}

// Export a hook for easy component integration
export const useAnalytics = () => {
  return {
    trackEvent,
    trackPageView,
    trackLead,
    trackCTAClick,
    trackFormInteraction,
    trackCalculatorUsage,
    trackExitIntent,
    trackChatInteraction,
    trackLeadMagnetDownload,
  }
}
