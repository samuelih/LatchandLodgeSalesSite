'use client'

import { ChatWidget } from '@/components/chat'
import ScrollProgress from '@/components/ui/ScrollProgress'
import CustomCursor from '@/components/ui/CustomCursor'

export default function GlobalComponents() {
  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      <ChatWidget />
    </>
  )
}
