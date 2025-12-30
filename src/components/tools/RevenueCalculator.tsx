'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MapPin,
  Home,
  Bed,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Calculator,
  TrendingUp,
  DollarSign,
  Mail,
  CheckCircle2,
  Waves,
  Flame,
  TreePine,
  Wifi,
  Car,
  Dog,
  Utensils,
  Gamepad2,
} from 'lucide-react'

interface CalculatorState {
  location: string
  propertyType: string
  bedrooms: number
  amenities: string[]
  email: string
}

interface RevenueEstimate {
  low: number
  mid: number
  high: number
  monthlyBreakdown: { month: string; revenue: number }[]
}

const locations = [
  { value: 'traverse', label: 'Traverse City Area', multiplier: 1.2 },
  { value: 'petoskey', label: 'Petoskey / Harbor Springs', multiplier: 1.15 },
  { value: 'charlevoix', label: 'Charlevoix', multiplier: 1.1 },
  { value: 'elk', label: 'Elk Rapids / Torch Lake', multiplier: 1.25 },
  { value: 'leland', label: 'Leland / Suttons Bay', multiplier: 1.15 },
  { value: 'frankfort', label: 'Frankfort / Beulah', multiplier: 1.0 },
  { value: 'other', label: 'Other Northern Michigan', multiplier: 0.9 },
]

const propertyTypes = [
  { value: 'lakefront', label: 'Lakefront Home', icon: Waves, multiplier: 1.4 },
  { value: 'cabin', label: 'Cabin / Cottage', icon: TreePine, multiplier: 1.1 },
  { value: 'house', label: 'Single Family Home', icon: Home, multiplier: 1.0 },
  { value: 'condo', label: 'Condo / Townhouse', icon: Home, multiplier: 0.85 },
]

const amenitiesList = [
  { value: 'lake_access', label: 'Lake Access', icon: Waves, bonus: 2500 },
  { value: 'hot_tub', label: 'Hot Tub', icon: Flame, bonus: 1800 },
  { value: 'fireplace', label: 'Fireplace', icon: Flame, bonus: 800 },
  { value: 'wifi', label: 'High-Speed WiFi', icon: Wifi, bonus: 500 },
  { value: 'garage', label: 'Garage Parking', icon: Car, bonus: 600 },
  { value: 'pet_friendly', label: 'Pet Friendly', icon: Dog, bonus: 1200 },
  { value: 'gourmet_kitchen', label: 'Gourmet Kitchen', icon: Utensils, bonus: 1000 },
  { value: 'game_room', label: 'Game Room', icon: Gamepad2, bonus: 900 },
]

const bedroomOptions = [1, 2, 3, 4, 5, 6]

const baseRates: Record<number, number> = {
  1: 18000,
  2: 28000,
  3: 42000,
  4: 58000,
  5: 75000,
  6: 95000,
}

const seasonalMultipliers = [
  { month: 'Jan', multiplier: 0.4 },
  { month: 'Feb', multiplier: 0.5 },
  { month: 'Mar', multiplier: 0.6 },
  { month: 'Apr', multiplier: 0.7 },
  { month: 'May', multiplier: 0.9 },
  { month: 'Jun', multiplier: 1.3 },
  { month: 'Jul', multiplier: 1.5 },
  { month: 'Aug', multiplier: 1.4 },
  { month: 'Sep', multiplier: 1.0 },
  { month: 'Oct', multiplier: 0.8 },
  { month: 'Nov', multiplier: 0.5 },
  { month: 'Dec', multiplier: 0.6 },
]

const calculateRevenue = (state: CalculatorState): RevenueEstimate => {
  const baseRate = baseRates[state.bedrooms] || baseRates[3]
  const locationMultiplier = locations.find(l => l.value === state.location)?.multiplier || 1
  const propertyMultiplier = propertyTypes.find(p => p.value === state.propertyType)?.multiplier || 1
  const amenityBonus = state.amenities.reduce((sum, a) => {
    const amenity = amenitiesList.find(am => am.value === a)
    return sum + (amenity?.bonus || 0)
  }, 0)

  const baseAnnual = baseRate * locationMultiplier * propertyMultiplier + amenityBonus

  const monthlyBreakdown = seasonalMultipliers.map(({ month, multiplier }) => ({
    month,
    revenue: Math.round((baseAnnual / 12) * multiplier),
  }))

  return {
    low: Math.round(baseAnnual * 0.85),
    mid: Math.round(baseAnnual),
    high: Math.round(baseAnnual * 1.2),
    monthlyBreakdown,
  }
}

export default function RevenueCalculator() {
  const [step, setStep] = useState(0)
  const [state, setState] = useState<CalculatorState>({
    location: '',
    propertyType: '',
    bedrooms: 3,
    amenities: [],
    email: '',
  })
  const [showResults, setShowResults] = useState(false)
  const [emailSubmitted, setEmailSubmitted] = useState(false)

  const steps = [
    { title: 'Location', icon: MapPin },
    { title: 'Property Type', icon: Home },
    { title: 'Bedrooms', icon: Bed },
    { title: 'Amenities', icon: Sparkles },
  ]

  const canProceed = () => {
    switch (step) {
      case 0: return state.location !== ''
      case 1: return state.propertyType !== ''
      case 2: return state.bedrooms > 0
      case 3: return true
      default: return false
    }
  }

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1)
    } else {
      setShowResults(true)
    }
  }

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1)
    }
  }

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (state.email) {
      // Would send to API
      setEmailSubmitted(true)
    }
  }

  const toggleAmenity = (value: string) => {
    setState(prev => ({
      ...prev,
      amenities: prev.amenities.includes(value)
        ? prev.amenities.filter(a => a !== value)
        : [...prev.amenities, value],
    }))
  }

  const estimate = calculateRevenue(state)

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="space-y-3">
            <p className="text-slate mb-4">Select your property's location in Northern Michigan:</p>
            {locations.map((location) => (
              <motion.button
                key={location.value}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setState({ ...state, location: location.value })}
                className={`w-full p-4 text-left rounded-xl border-2 transition-all ${
                  state.location === location.value
                    ? 'border-coral bg-coral/5'
                    : 'border-slate-light/50 hover:border-coral/50'
                }`}
              >
                <span className="font-medium text-slate-dark">{location.label}</span>
              </motion.button>
            ))}
          </div>
        )

      case 1:
        return (
          <div className="space-y-3">
            <p className="text-slate mb-4">What type of property do you have?</p>
            <div className="grid grid-cols-2 gap-4">
              {propertyTypes.map((type) => (
                <motion.button
                  key={type.value}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setState({ ...state, propertyType: type.value })}
                  className={`p-6 text-center rounded-xl border-2 transition-all ${
                    state.propertyType === type.value
                      ? 'border-coral bg-coral/5'
                      : 'border-slate-light/50 hover:border-coral/50'
                  }`}
                >
                  <type.icon className={`w-8 h-8 mx-auto mb-2 ${
                    state.propertyType === type.value ? 'text-coral' : 'text-slate'
                  }`} />
                  <span className="font-medium text-slate-dark">{type.label}</span>
                </motion.button>
              ))}
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-4">
            <p className="text-slate mb-4">How many bedrooms does your property have?</p>
            <div className="grid grid-cols-3 gap-3">
              {bedroomOptions.map((num) => (
                <motion.button
                  key={num}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setState({ ...state, bedrooms: num })}
                  className={`p-6 text-center rounded-xl border-2 transition-all ${
                    state.bedrooms === num
                      ? 'border-coral bg-coral/5'
                      : 'border-slate-light/50 hover:border-coral/50'
                  }`}
                >
                  <span className="text-2xl font-bold text-slate-dark">{num}{num === 6 ? '+' : ''}</span>
                  <span className="block text-sm text-slate mt-1">
                    {num === 1 ? 'Bedroom' : 'Bedrooms'}
                  </span>
                </motion.button>
              ))}
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-4">
            <p className="text-slate mb-4">Select all amenities your property offers:</p>
            <div className="grid grid-cols-2 gap-3">
              {amenitiesList.map((amenity) => (
                <motion.button
                  key={amenity.value}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toggleAmenity(amenity.value)}
                  className={`p-4 text-left rounded-xl border-2 transition-all flex items-center gap-3 ${
                    state.amenities.includes(amenity.value)
                      ? 'border-coral bg-coral/5'
                      : 'border-slate-light/50 hover:border-coral/50'
                  }`}
                >
                  <amenity.icon className={`w-5 h-5 ${
                    state.amenities.includes(amenity.value) ? 'text-coral' : 'text-slate'
                  }`} />
                  <span className="font-medium text-slate-dark text-sm">{amenity.label}</span>
                </motion.button>
              ))}
            </div>
          </div>
        )

      default:
        return null
    }
  }

  if (showResults) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl p-8 md:p-12 shadow-xl max-w-2xl mx-auto"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-coral/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="w-8 h-8 text-coral" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-dark mb-2">
            Your Estimated Revenue
          </h2>
          <p className="text-slate">Based on your property details</p>
        </div>

        {/* Revenue Range */}
        <div className="bg-gradient-to-r from-coral/10 via-coral/5 to-coral/10 rounded-2xl p-6 mb-8">
          <div className="text-center">
            <p className="text-slate text-sm mb-2">Estimated Annual Revenue</p>
            <div className="flex items-center justify-center gap-4">
              <span className="text-slate">${estimate.low.toLocaleString()}</span>
              <span className="text-3xl md:text-4xl font-bold text-coral">
                ${estimate.mid.toLocaleString()}
              </span>
              <span className="text-slate">${estimate.high.toLocaleString()}</span>
            </div>
            <p className="text-sm text-slate mt-2">Low - Average - High</p>
          </div>
        </div>

        {/* Monthly Breakdown */}
        <div className="mb-8">
          <h3 className="font-bold text-slate-dark mb-4 flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-coral" />
            Monthly Breakdown
          </h3>
          <div className="grid grid-cols-6 gap-2">
            {estimate.monthlyBreakdown.map((month) => (
              <div key={month.month} className="text-center">
                <div
                  className="bg-coral/20 rounded-t-lg mx-auto w-full"
                  style={{
                    height: `${(month.revenue / Math.max(...estimate.monthlyBreakdown.map(m => m.revenue))) * 80}px`,
                    minHeight: '20px'
                  }}
                />
                <p className="text-xs text-slate mt-1">{month.month}</p>
                <p className="text-xs font-medium text-slate-dark">${(month.revenue / 1000).toFixed(1)}k</p>
              </div>
            ))}
          </div>
        </div>

        {/* Email Capture */}
        {!emailSubmitted ? (
          <div className="bg-slate-dark rounded-2xl p-6 text-white">
            <h3 className="font-bold mb-2">Get Your Personalized Estimate</h3>
            <p className="text-white/70 text-sm mb-4">
              Enter your email to receive a detailed analysis and speak with our team.
            </p>
            <form onSubmit={handleEmailSubmit} className="flex gap-3">
              <div className="flex-1 relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                <input
                  type="email"
                  value={state.email}
                  onChange={(e) => setState({ ...state, email: e.target.value })}
                  placeholder="Enter your email"
                  className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/50 focus:outline-none focus:border-coral"
                  required
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="px-6 py-3 bg-coral text-white rounded-xl font-semibold hover:bg-coral-dark transition-colors"
              >
                Send
              </motion.button>
            </form>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-green-500/10 rounded-2xl p-6 text-center"
          >
            <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-3" />
            <h3 className="font-bold text-slate-dark mb-2">Thank You!</h3>
            <p className="text-slate">
              We'll send your detailed estimate and reach out within 2 hours.
            </p>
          </motion.div>
        )}

        <button
          onClick={() => {
            setShowResults(false)
            setStep(0)
            setState({ location: '', propertyType: '', bedrooms: 3, amenities: [], email: '' })
            setEmailSubmitted(false)
          }}
          className="mt-6 text-coral font-medium hover:underline w-full text-center"
        >
          Start Over
        </button>
      </motion.div>
    )
  }

  return (
    <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="w-14 h-14 bg-coral/10 rounded-xl flex items-center justify-center">
          <Calculator className="w-7 h-7 text-coral" />
        </div>
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-dark">Revenue Calculator</h2>
          <p className="text-slate">Estimate your rental income potential</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between mb-3">
          {steps.map((s, i) => (
            <div
              key={i}
              className={`flex items-center gap-2 ${i <= step ? 'text-coral' : 'text-slate-light'}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                i < step ? 'bg-coral text-white' : i === step ? 'bg-coral/20 text-coral' : 'bg-slate-light/30'
              }`}>
                {i < step ? <CheckCircle2 className="w-5 h-5" /> : i + 1}
              </div>
              <span className="hidden md:block text-sm font-medium">{s.title}</span>
            </div>
          ))}
        </div>
        <div className="h-2 bg-slate-light/30 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${((step + 1) / steps.length) * 100}%` }}
            className="h-full bg-coral rounded-full"
          />
        </div>
      </div>

      {/* Step Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          {renderStep()}
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex justify-between mt-8 pt-6 border-t border-slate-light/30">
        <button
          onClick={handleBack}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-colors ${
            step > 0 ? 'text-slate hover:text-coral' : 'invisible'
          }`}
        >
          <ArrowLeft className="w-5 h-5" />
          Back
        </button>
        <motion.button
          whileHover={{ scale: canProceed() ? 1.02 : 1 }}
          whileTap={{ scale: canProceed() ? 0.98 : 1 }}
          onClick={handleNext}
          disabled={!canProceed()}
          className={`flex items-center gap-2 px-8 py-3 rounded-xl font-semibold transition-all ${
            canProceed()
              ? 'bg-coral text-white hover:bg-coral-dark'
              : 'bg-slate-light/30 text-slate cursor-not-allowed'
          }`}
        >
          {step === steps.length - 1 ? 'Calculate' : 'Next'}
          <ArrowRight className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  )
}
