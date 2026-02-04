"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"

const ContactSupport = () => {
  const navigate = useNavigate()
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    priority: "normal",
  })
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleContactSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    setTimeout(() => {
      setFormSubmitted(true)
      setIsSubmitting(false)
      setTimeout(() => {
        setFormSubmitted(false)
        setContactForm({ name: "", email: "", subject: "", message: "", priority: "normal" })
      }, 3000)
    }, 2000)
  }

  const supportOptions = [
    {
      title: "Bug Report",
      description: "Report technical issues or unexpected behavior",
    },
    {
      title: "Feature Request",
      description: "Suggest new features or improvements",
    },
    {
      title: "General Question",
      description: "Ask questions about using TaskFlow",
    },
    {
      title: "Account Support",
      description: "Help with account settings or access issues",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1
                className="text-lg font-semibold text-slate-900 cursor-pointer hover:text-slate-700 transition-colors"
                onClick={() => navigate("/dashboard")}
              >
                TaskFlow
              </h1>
            </div>
            <div className="flex items-center">
              <button
                onClick={() => navigate("/help-center")}
                className="text-slate-600 hover:text-slate-900 text-sm font-medium transition-colors"
              >
                ← Back to Help Center
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-semibold text-slate-900 mb-4">Contact Support</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            We're here to help! Choose the type of support you need or submit a general inquiry below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Support Options */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-6">What can we help with?</h2>

            <div className="space-y-4">
              {supportOptions.map((option, index) => (
                <div
                  key={index}
                  className="bg-slate-50 border border-slate-200 rounded-lg p-5 hover:border-slate-300 hover:bg-slate-100 transition-all duration-200"
                >
                  <h3 className="text-base font-semibold text-slate-900 mb-1">{option.title}</h3>
                  <p className="text-slate-600 text-sm">{option.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-8">
            {!formSubmitted ? (
              <>
                <h3 className="text-xl font-semibold text-slate-900 mb-6">Send us a message</h3>

                <form onSubmit={handleContactSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Name *</label>
                    <input
                      type="text"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      required
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none transition-all bg-white text-slate-900"
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Email *</label>
                    <input
                      type="email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      required
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none transition-all bg-white text-slate-900"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Priority</label>
                    <select
                      value={contactForm.priority}
                      onChange={(e) => setContactForm({ ...contactForm, priority: e.target.value })}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none transition-all bg-white text-slate-900"
                    >
                      <option value="low">Low - General inquiry</option>
                      <option value="normal">Normal - Standard support</option>
                      <option value="high">High - Urgent issue</option>
                      <option value="critical">Critical - System down</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Subject *</label>
                    <input
                      type="text"
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                      required
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none transition-all bg-white text-slate-900"
                      placeholder="Brief description of your issue"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Message *</label>
                    <textarea
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      required
                      rows="5"
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none transition-all bg-white text-slate-900 resize-none"
                      placeholder="Please describe your issue in detail..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-slate-900 text-white py-2.5 rounded-lg font-medium hover:bg-slate-800 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center">
                        <svg className="animate-spin h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24">
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Sending Message...
                      </span>
                    ) : (
                      "Send Message"
                    )}
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-50 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Message Sent Successfully!</h3>
                <p className="text-slate-600 text-sm mb-4">
                  Thank you for contacting TaskFlow support. Our team will review your message and respond within 24
                  hours.
                </p>
                <button
                  onClick={() => navigate("/help-center")}
                  className="px-6 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
                >
                  Return to Help Center
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactSupport
