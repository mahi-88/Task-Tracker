"use client"

import { useNavigate } from "react-router-dom"

const ProductivityTips = () => {
  const navigate = useNavigate()

  const tips = [
    {
      title: "Set Clear Goals",
      description:
        "Break down large projects into smaller, manageable tasks. Use our priority system to focus on what matters most.",
    },
    {
      title: "Time Blocking",
      description:
        "Dedicate specific time blocks to different types of tasks. This helps maintain focus and prevents multitasking.",
    },
    {
      title: "Daily Review",
      description:
        "End each day with a quick review of completed tasks and plan for tomorrow. This builds momentum and accountability.",
    },
    {
      title: "The 2-Minute Rule",
      description: "If a task takes less than 2 minutes, do it immediately. This prevents small tasks from piling up.",
    },
    {
      title: "Mindful Breaks",
      description:
        "Take short breaks between tasks to maintain mental clarity. Use techniques like deep breathing or stretching.",
    },
    {
      title: "Track Your Progress",
      description:
        "Regularly review your task completion patterns. Use our dashboard to visualize your productivity trends.",
    },
    {
      title: "Batch Similar Tasks",
      description:
        "Group similar tasks together and tackle them in focused sessions. This reduces context switching and improves efficiency.",
    },
    {
      title: "Learn to Say No",
      description:
        "Politely decline tasks that don't align with your priorities. Focus on high-impact activities that move you toward your goals.",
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
                onClick={() => navigate("/dashboard")}
                className="text-slate-600 hover:text-slate-900 text-sm font-medium transition-colors"
              >
                ← Back to Dashboard
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-semibold text-slate-900 mb-4">Productivity Tips & Tricks</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Master the art of productivity with these proven strategies and techniques. Transform your workflow and
            achieve more in less time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {tips.map((tip, index) => (
            <div
              key={index}
              className="bg-slate-50 border border-slate-200 rounded-lg p-6 hover:border-slate-300 hover:bg-slate-100 transition-all duration-200"
            >
              <h3 className="text-lg font-semibold text-slate-900 mb-3">{tip.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{tip.description}</p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-8 max-w-2xl mx-auto text-center">
          <h3 className="text-xl font-semibold text-slate-900 mb-3">Ready to Apply These Tips?</h3>
          <p className="text-slate-600 mb-6 text-sm">
            Start implementing these productivity strategies in your daily workflow and watch your efficiency soar!
          </p>
          <button
            onClick={() => navigate("/tasks")}
            className="px-6 py-2.5 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition-colors duration-200"
          >
            Start Managing Tasks →
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductivityTips
