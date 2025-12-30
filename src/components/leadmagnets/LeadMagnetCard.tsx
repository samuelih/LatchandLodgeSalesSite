'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, ArrowRight } from 'lucide-react'
import LeadMagnetModal, { leadMagnets, LeadMagnet } from './LeadMagnetModal'

interface LeadMagnetCardProps {
  magnetId: string
  variant?: 'default' | 'compact' | 'featured'
}

export default function LeadMagnetCard({ magnetId, variant = 'default' }: LeadMagnetCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const magnet = leadMagnets.find((m) => m.id === magnetId)
  if (!magnet) return null

  const Icon = magnet.icon

  if (variant === 'compact') {
    return (
      <>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-slate-light/20 text-left w-full"
        >
          <div className="w-10 h-10 bg-coral/10 rounded-lg flex items-center justify-center flex-shrink-0">
            <Icon className="w-5 h-5 text-coral" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-slate-dark text-sm truncate">{magnet.title}</h3>
            <p className="text-xs text-slate truncate">{magnet.description}</p>
          </div>
          <Download className="w-4 h-4 text-coral flex-shrink-0" />
        </motion.button>
        <LeadMagnetModal
          magnetId={magnetId}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </>
    )
  }

  if (variant === 'featured') {
    return (
      <>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-slate-dark to-slate-dark/90 rounded-3xl p-8 text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-coral/20 rounded-full blur-3xl" />
          <div className="relative">
            <div className="w-16 h-16 bg-coral/20 rounded-2xl flex items-center justify-center mb-6">
              <Icon className="w-8 h-8 text-coral" />
            </div>
            <h3 className="text-2xl font-bold mb-2">{magnet.title}</h3>
            <p className="text-white/70 mb-6">{magnet.description}</p>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-coral text-white rounded-full font-semibold hover:bg-coral-dark transition-colors"
            >
              <Download className="w-5 h-5" />
              Download Free Guide
            </motion.button>
          </div>
        </motion.div>
        <LeadMagnetModal
          magnetId={magnetId}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </>
    )
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        whileHover={{ y: -5 }}
        className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-slate-light/10"
      >
        <div className="w-14 h-14 bg-coral/10 rounded-xl flex items-center justify-center mb-4">
          <Icon className="w-7 h-7 text-coral" />
        </div>
        <h3 className="text-lg font-bold text-slate-dark mb-2">{magnet.title}</h3>
        <p className="text-slate text-sm mb-4">{magnet.description}</p>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 text-coral font-semibold hover:gap-3 transition-all text-sm"
        >
          Download Free
          <ArrowRight className="w-4 h-4" />
        </motion.button>
      </motion.div>
      <LeadMagnetModal
        magnetId={magnetId}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  )
}
