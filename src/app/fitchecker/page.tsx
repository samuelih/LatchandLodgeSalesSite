'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Home,
  MapPin,
  Bed,
  Calendar,
  Sparkles,
  HelpCircle,
} from 'lucide-react'

const questions = [
  {
    id: 1,
    question: 'Where is your property located?',
    icon: MapPin,
    options: [
      { label: 'Traverse City Area', value: 'traverse', score: 10 },
      { label: 'Petoskey / Harbor Springs', value: 'petoskey', score: 10 },
      { label: 'Charlevoix', value: 'charlevoix', score: 10 },
      { label: 'Elk Rapids / Torch Lake', value: 'elk', score: 10 },
      { label: 'Other Northern Michigan', value: 'other_nm', score: 8 },
      { label: 'Outside Northern Michigan', value: 'outside', score: 0 },
    ],
  },
  {
    id: 2,
    question: 'What type of property is it?',
    icon: Home,
    options: [
      { label: 'Single Family Home', value: 'house', score: 10 },
      { label: 'Cabin / Cottage', value: 'cabin', score: 10 },
      { label: 'Condo / Townhouse', value: 'condo', score: 8 },
      { label: 'Apartment', value: 'apartment', score: 5 },
      { label: 'Other', value: 'other', score: 5 },
    ],
  },
  {
    id: 3,
    question: 'How many bedrooms does your property have?',
    icon: Bed,
    options: [
      { label: '1 Bedroom', value: '1', score: 6 },
      { label: '2 Bedrooms', value: '2', score: 8 },
      { label: '3 Bedrooms', value: '3', score: 10 },
      { label: '4+ Bedrooms', value: '4+', score: 10 },
    ],
  },
  {
    id: 4,
    question: 'How often would you like to rent your property?',
    icon: Calendar,
    options: [
      { label: 'Year-round', value: 'year', score: 10 },
      { label: 'Seasonal (Summer/Winter)', value: 'seasonal', score: 8 },
      { label: 'Occasional weekends', value: 'weekends', score: 5 },
      { label: 'Not sure yet', value: 'unsure', score: 7 },
    ],
  },
]

export default function FitCheckerPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<Record<number, { label: string; score: number }>>({})
  const [showResults, setShowResults] = useState(false)

  const handleAnswer = (option: { label: string; score: number }) => {
    setAnswers({ ...answers, [questions[currentStep].id]: option })

    if (currentStep < questions.length - 1) {
      setTimeout(() => setCurrentStep(currentStep + 1), 300)
    } else {
      setTimeout(() => setShowResults(true), 300)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleRestart = () => {
    setCurrentStep(0)
    setAnswers({})
    setShowResults(false)
  }

  const totalScore = Object.values(answers).reduce((sum, ans) => sum + ans.score, 0)
  const maxScore = questions.length * 10
  const percentage = Math.round((totalScore / maxScore) * 100)

  const getResultMessage = () => {
    if (percentage >= 80) {
      return {
        title: "Great News! Your Property is a Perfect Fit!",
        description:
          "Based on your answers, your property is an excellent candidate for our management services. We'd love to learn more and discuss how we can help you maximize your rental income.",
        icon: CheckCircle2,
        color: 'text-green-500',
        bgColor: 'bg-green-500/10',
      }
    } else if (percentage >= 50) {
      return {
        title: "Your Property Could Be a Good Fit!",
        description:
          "While there are a few factors to consider, we'd be happy to discuss your property and explore how we might work together.",
        icon: HelpCircle,
        color: 'text-yellow-500',
        bgColor: 'bg-yellow-500/10',
      }
    } else {
      return {
        title: "We May Not Be the Best Fit Right Now",
        description:
          "Based on your location, we currently focus on Northern Michigan properties. However, we're always expanding! Feel free to reach out to discuss future possibilities.",
        icon: XCircle,
        color: 'text-coral',
        bgColor: 'bg-coral/10',
      }
    }
  }

  const result = getResultMessage()

  return (
    <main className="pt-20 min-h-screen bg-cream">
      {/* Hero Section */}
      <section className="bg-slate-dark py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-coral/10 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-3xl mx-auto px-6 lg:px-8 relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-coral/20 rounded-full text-coral text-sm mb-6"
          >
            <Sparkles className="w-4 h-4" />
            Quick Assessment
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mb-4"
          >
            Is Your Property a <span className="text-coral">Good Fit?</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-white/70"
          >
            Answer a few quick questions to see if your property qualifies for our management services.
          </motion.p>
        </div>
      </section>

      {/* Quiz Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-2xl mx-auto px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {!showResults ? (
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                {/* Progress bar */}
                <div className="mb-8">
                  <div className="flex justify-between text-sm text-slate mb-2">
                    <span>Question {currentStep + 1} of {questions.length}</span>
                    <span>{Math.round(((currentStep + 1) / questions.length) * 100)}%</span>
                  </div>
                  <div className="h-2 bg-slate-light/30 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
                      className="h-full bg-coral rounded-full"
                    />
                  </div>
                </div>

                {/* Question */}
                <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-14 h-14 bg-coral/10 rounded-xl flex items-center justify-center">
                      {(() => {
                        const IconComponent = questions[currentStep].icon
                        return <IconComponent className="w-7 h-7 text-coral" />
                      })()}
                    </div>
                    <h2 className="text-xl md:text-2xl font-bold text-slate-dark">
                      {questions[currentStep].question}
                    </h2>
                  </div>

                  <div className="space-y-3">
                    {questions[currentStep].options.map((option, index) => (
                      <motion.button
                        key={option.value}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        onClick={() => handleAnswer(option)}
                        className={`w-full p-4 text-left rounded-xl border-2 transition-all duration-200 ${
                          answers[questions[currentStep].id]?.label === option.label
                            ? 'border-coral bg-coral/5'
                            : 'border-slate-light/50 hover:border-coral/50 hover:bg-cream'
                        }`}
                      >
                        <span className="font-medium text-slate-dark">{option.label}</span>
                      </motion.button>
                    ))}
                  </div>

                  {currentStep > 0 && (
                    <button
                      onClick={handleBack}
                      className="mt-6 flex items-center gap-2 text-slate hover:text-coral transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back
                    </button>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-3xl p-8 md:p-12 shadow-xl text-center"
              >
                <div className={`w-20 h-20 ${result.bgColor} rounded-full flex items-center justify-center mx-auto mb-6`}>
                  <result.icon className={`w-10 h-10 ${result.color}`} />
                </div>

                <h2 className="text-2xl md:text-3xl font-bold text-slate-dark mb-4">
                  {result.title}
                </h2>

                <p className="text-slate text-lg mb-8 max-w-lg mx-auto">
                  {result.description}
                </p>

                {/* Score breakdown */}
                <div className="bg-cream rounded-xl p-6 mb-8">
                  <h3 className="font-bold text-slate-dark mb-4">Your Answers:</h3>
                  <div className="space-y-2 text-left">
                    {questions.map((q) => (
                      <div key={q.id} className="flex justify-between text-sm">
                        <span className="text-slate">{q.question}</span>
                        <span className="font-medium text-slate-dark">
                          {answers[q.id]?.label || 'Not answered'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/contact-us"
                    className="btn-primary group"
                  >
                    Let&apos;s Talk
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <button
                    onClick={handleRestart}
                    className="px-6 py-3 border-2 border-slate-light text-slate-dark rounded-full font-semibold hover:border-coral hover:text-coral transition-colors"
                  >
                    Start Over
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </main>
  )
}
