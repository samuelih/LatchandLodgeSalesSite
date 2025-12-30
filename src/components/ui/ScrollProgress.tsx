'use client'

import { useEffect, useRef } from 'react'

export default function ScrollProgress() {
  const progressRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number | null>(null)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const updateProgress = () => {
      if (!progressRef.current) return

      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollProgress = scrollHeight > 0 ? window.scrollY / scrollHeight : 0

      // Only update if scroll position actually changed
      if (Math.abs(window.scrollY - lastScrollY.current) > 1) {
        progressRef.current.style.transform = `scaleX(${scrollProgress})`
        lastScrollY.current = window.scrollY
      }

      rafRef.current = null
    }

    const handleScroll = () => {
      // Throttle with RAF for 60fps max
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(updateProgress)
      }
    }

    // Initial update
    updateProgress()

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
      }
    }
  }, [])

  return (
    <div
      ref={progressRef}
      className="fixed top-0 left-0 right-0 h-0.5 bg-coral z-[100] origin-left"
      style={{
        transform: 'scaleX(0)',
        willChange: 'transform',
      }}
    />
  )
}
