

import { useState } from "react"
import { useNavigate } from "react-router-dom"

const HelpCenter = () => {
  const navigate = useNavigate()
const [expandedFaq, setExpandedFaq] = useState(null)

  const helpTopics = [
    {
      icon: "📝",
      title: "Getting Started",
      description: "Learn how to create your first task, set priorities, and organize your workflow effectively.",
      action: () => navigate("/tasks"),
    },
    {
      icon: "🔍",
      title: "Filtering & Search",
      description:
        "Use our advanced filtering system to find tasks by status, priority, or search through titles and descriptions.",
      action: () => navigate("/tasks"),
    },
    {
      icon: "💾",
      title: "Data Export & Backup",
      description: "Learn how to export your tasks, backup your data, and keep your information safe and accessible.",
      action: () => navigate("/data-export"),
    },
    {
      icon: "📊",
      title: "Dashboard Overview",
      description: "Understand your productivity metrics and track your progress with our comprehensive dashboard.",
      action: () => navigate("/dashboard"),
    },
    {
      icon: "🎯",
      title: "Task Management",
      description: "Master the art of creating, editing, and organizing tasks with our powerful management tools.",
      action: () => navigate("/tasks"),
    },
    {
      icon: "💡",
      title: "Productivity Tips",
      description: "Discover proven strategies and techniques to boost your productivity and efficiency.",
      action: () => navigate("/productivity-tips"),
    },
  ]

  const faqs = [
    {
      question: "How do I create a new task?",
      answer:
        'Click the "Add New Task" button in the Tasks page, fill in the title, description, status, and priority, then click "Create Task".',
    },
    {
      question: "Can I edit tasks after creating them?",
      answer: "Yes! Click the edit icon (pencil) on any task card to modify its details, status, or priority.",
    },
    {
      question: "How does the filtering system work?",
      answer:
        "Use the search bar and filter dropdowns at the top of the Tasks page to find specific tasks by title, status, or priority.",
    },
    {
      question: "What do the priority levels mean?",
      answer:
        "High priority (🔴) tasks are urgent and important. Medium priority (🟠) tasks are important but not urgent. Low priority (⚪) tasks are neither urgent nor highly important.",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-slate-200 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button
              onClick={() => navigate("/dashboard")}
              className="text-lg font-semibold text-slate-900 hover:text-slate-600 transition-colors"
            >
              TaskFlow
            </button>
            <button
              onClick={() => navigate("/dashboard")}
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              ← Back to Dashboard
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Help Center</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Find answers to common questions and learn how to make the most of TaskFlow. We're here to help you succeed.
          </p>
        </div>

        {/* Help Topics */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-12">How Can We Help?</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {helpTopics.map((topic, index) => (
              <button
                key={index}
                onClick={topic.action}
                className="text-left bg-slate-50 border border-slate-200 rounded-lg p-6 hover:border-slate-300 hover:bg-white hover:shadow-sm transition-all duration-200"
              >
                <div className="text-3xl mb-4">{topic.icon}</div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{topic.title}</h3>
                <p className="text-sm text-slate-600 mb-4 leading-relaxed">{topic.description}</p>
                <div className="text-sm font-medium text-slate-700 flex items-center">
                  Learn More
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-8 mb-16">
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">Frequently Asked Questions</h2>

          <div className="space-y-3 max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-slate-200 rounded-lg overflow-hidden hover:border-slate-300 transition-colors"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full px-6 py-4 text-left font-medium text-slate-900 hover:bg-slate-100 transition-colors flex items-center justify-between"
                >
                  {faq.question}
                  <svg
                    className={`w-5 h-5 text-slate-600 transition-transform duration-200 ${
                      expandedFaq === index ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </button>

                {expandedFaq === index && (
                  <div className="px-6 py-4 bg-white border-t border-slate-200 text-slate-600 text-sm leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div className="text-center">
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-slate-900 mb-2">Still Need Help?</h3>
            <p className="text-slate-600 mb-6">Can't find what you're looking for? Our support team is here to help!</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => navigate("/contact-support")}
                className="px-6 py-2 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition-colors"
              >
                Contact Support
              </button>
              <button
                onClick={() => navigate("/dashboard")}
                className="px-6 py-2 bg-white border border-slate-200 text-slate-900 rounded-lg font-medium hover:bg-slate-50 transition-colors"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HelpCenter
