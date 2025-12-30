'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  Send,
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  ArrowRight,
  MessageSquare,
  Calendar,
} from 'lucide-react'

const contactMethods = [
  {
    icon: Phone,
    title: 'Call Us',
    description: 'Speak directly with our team',
    value: '(309) 885-5314',
    href: 'tel:+13098855314',
  },
  {
    icon: Mail,
    title: 'Email Us',
    description: 'We respond within 2 hours',
    value: 'info@latchandlodge.com',
    href: 'mailto:info@latchandlodge.com',
  },
  {
    icon: Clock,
    title: 'Hours',
    description: 'Monday - Friday',
    value: '9 AM - 6 PM EST',
    href: null,
  },
]

export default function ContactUsPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    propertyAddress: '',
    message: '',
    hearAbout: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="bg-slate-dark py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 -left-1/4 w-[500px] h-[500px] bg-coral/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-coral/5 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-white/80 text-sm mb-6"
            >
              <MessageSquare className="w-4 h-4 text-coral" />
              Let&apos;s Connect
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6"
            >
              Get in <span className="text-coral">Touch</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-white/70"
            >
              Ready to maximize your rental income? Have questions about our services? We&apos;d love to hear from you.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-cream py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-2xl font-bold text-slate-dark mb-6">
                  Contact Information
                </h2>

                <div className="space-y-6 mb-10">
                  {contactMethods.map((method, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      {method.href ? (
                        <a
                          href={method.href}
                          className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow group"
                        >
                          <div className="w-12 h-12 bg-coral/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-coral/20 transition-colors">
                            <method.icon className="w-6 h-6 text-coral" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-slate-dark">{method.title}</h3>
                            <p className="text-sm text-slate mb-1">{method.description}</p>
                            <p className="text-coral font-medium">{method.value}</p>
                          </div>
                        </a>
                      ) : (
                        <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm">
                          <div className="w-12 h-12 bg-coral/10 rounded-xl flex items-center justify-center flex-shrink-0">
                            <method.icon className="w-6 h-6 text-coral" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-slate-dark">{method.title}</h3>
                            <p className="text-sm text-slate mb-1">{method.description}</p>
                            <p className="text-slate-dark font-medium">{method.value}</p>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>

                {/* Location Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="bg-slate-dark rounded-2xl p-6 text-white"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <MapPin className="w-6 h-6 text-coral" />
                    <h3 className="font-bold">Service Area</h3>
                  </div>
                  <p className="text-white/70">
                    We proudly serve Northern Michigan, including Traverse City, Petoskey, Charlevoix, Elk Rapids, and surrounding areas.
                  </p>
                </motion.div>
              </motion.div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-3xl p-8 md:p-10 shadow-xl"
              >
                {!isSubmitted ? (
                  <>
                    <h2 className="text-2xl font-bold text-slate-dark mb-2">
                      Send Us a Message
                    </h2>
                    <p className="text-slate mb-8">
                      Fill out the form below and we&apos;ll get back to you within 2 hours.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium text-slate-dark mb-2">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 rounded-xl border border-slate-light/50 focus:border-coral focus:ring-2 focus:ring-coral/20 transition-all outline-none"
                            placeholder="John Smith"
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-slate-dark mb-2">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 rounded-xl border border-slate-light/50 focus:border-coral focus:ring-2 focus:ring-coral/20 transition-all outline-none"
                            placeholder="john@example.com"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="phone" className="block text-sm font-medium text-slate-dark mb-2">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl border border-slate-light/50 focus:border-coral focus:ring-2 focus:ring-coral/20 transition-all outline-none"
                            placeholder="(555) 123-4567"
                          />
                        </div>
                        <div>
                          <label htmlFor="propertyAddress" className="block text-sm font-medium text-slate-dark mb-2">
                            Property Location
                          </label>
                          <input
                            type="text"
                            id="propertyAddress"
                            name="propertyAddress"
                            value={formData.propertyAddress}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl border border-slate-light/50 focus:border-coral focus:ring-2 focus:ring-coral/20 transition-all outline-none"
                            placeholder="City, State"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="hearAbout" className="block text-sm font-medium text-slate-dark mb-2">
                          How did you hear about us?
                        </label>
                        <select
                          id="hearAbout"
                          name="hearAbout"
                          value={formData.hearAbout}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-slate-light/50 focus:border-coral focus:ring-2 focus:ring-coral/20 transition-all outline-none bg-white"
                        >
                          <option value="">Select an option</option>
                          <option value="google">Google Search</option>
                          <option value="referral">Friend/Family Referral</option>
                          <option value="social">Social Media</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-slate-dark mb-2">
                          Message *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          rows={4}
                          className="w-full px-4 py-3 rounded-xl border border-slate-light/50 focus:border-coral focus:ring-2 focus:ring-coral/20 transition-all outline-none resize-none"
                          placeholder="Tell us about your property and what you're looking for..."
                        />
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
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Message
                            <Send className="w-5 h-5" />
                          </>
                        )}
                      </motion.button>
                    </form>
                  </>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-10 h-10 text-green-500" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-dark mb-4">
                      Message Sent Successfully!
                    </h2>
                    <p className="text-slate mb-8">
                      Thank you for reaching out. We&apos;ll get back to you within 2 hours during business hours.
                    </p>
                    <Link href="/" className="btn-secondary">
                      Back to Home
                    </Link>
                  </motion.div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ CTA */}
      <section className="bg-cream-light py-16">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-dark mb-4">
              Have Questions About Our Pricing?
            </h2>
            <p className="text-slate mb-6">
              Check out our pricing page for detailed information about our services and rates.
            </p>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 text-coral font-semibold hover:gap-3 transition-all"
            >
              View Pricing Details
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
