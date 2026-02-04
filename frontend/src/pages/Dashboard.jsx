"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import Footer from "../components/Footer"
import axiosInstance from "../api/axios"

const Dashboard = () => {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem("user") || "{}")
  const [showTipsModal, setShowTipsModal] = useState(false)
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    navigate("/login")
  }

  const handleLearnMore = () => {
    setShowTipsModal(true)
  }

  useEffect(() => {
    fetchTaskStats()
  }, [])

  const fetchTaskStats = async () => {
    try {
      const res = await axiosInstance.get("/api/tasks")
      setTasks(res.data.tasks)
    } catch (err) {
      console.error("Dashboard fetch error:", err)
    } finally {
      setLoading(false)
    }
  }

  const total = tasks.length
  const completed = tasks.filter((t) => t.status === "completed").length
  const inProgress = tasks.filter((t) => t.status === "in-progress").length
  const pending = tasks.filter((t) => t.status === "pending").length

  const stats = [
    {
      label: "Total Tasks",
      value: total,
      bgColor: "bg-slate-50",
      textColor: "text-slate-900",
      borderColor: "border-slate-200",
    },
    {
      label: "Completed",
      value: completed,
      bgColor: "bg-emerald-50",
      textColor: "text-emerald-900",
      borderColor: "border-emerald-200",
    },
    {
      label: "In Progress",
      value: inProgress,
      bgColor: "bg-amber-50",
      textColor: "text-amber-900",
      borderColor: "border-amber-200",
    },
    {
      label: "Pending",
      value: pending,
      bgColor: "bg-rose-50",
      textColor: "text-rose-900",
      borderColor: "border-rose-200",
    },
  ]

  const steps = [
    {
      number: 1,
      title: "Create Tasks",
      description: "Add new tasks with titles, descriptions, and priorities",
    },
    {
      number: 2,
      title: "Organize & Filter",
      description: "Filter tasks by status and priority to stay organized",
    },
    {
      number: 3,
      title: "Track Progress",
      description: "Update task status and mark them as complete",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <h1 className="text-lg font-semibold text-slate-900">TaskFlow</h1>
            <div className="flex items-center gap-4">
              <span className="text-sm text-slate-600">Welcome, {user.name || "User"}</span>
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors duration-200"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h2 className="text-3xl font-semibold text-slate-900 mb-3">Welcome to TaskFlow</h2>
          <p className="text-base text-slate-600 max-w-2xl">
            Your task management solution. Stay organized, productive, and achieve your goals efficiently.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={`${stat.bgColor} ${stat.borderColor} border rounded-lg p-6 hover:shadow-sm transition-shadow duration-200`}
            >
              <p className="text-sm font-medium text-slate-600 mb-2">{stat.label}</p>
              <p className={`text-3xl font-semibold ${stat.textColor}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          <div className="border border-slate-200 rounded-lg p-8 bg-white hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Quick Actions</h3>
            </div>
            <p className="text-sm text-slate-600 mb-6">
              Jump right into managing your tasks with our streamlined interface.
            </p>
            <button
              onClick={() => navigate("/tasks")}
              className="w-full px-4 py-2.5 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors duration-200"
            >
              Manage Tasks
            </button>
          </div>

          <div className="border border-slate-200 rounded-lg p-8 bg-white hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Get Inspired</h3>
            </div>
            <p className="text-sm text-slate-600 mb-6">
              Discover productivity tips and best practices to supercharge your workflow.
            </p>
            <button
              onClick={handleLearnMore}
              className="w-full px-4 py-2.5 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors duration-200"
            >
              Learn More
            </button>
          </div>
        </div>

        <div className="border border-slate-200 rounded-lg p-8 bg-white">
          <h3 className="text-xl font-semibold text-slate-900 mb-8">Getting Started</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div key={step.number} className="text-center">
                <div className="w-10 h-10 rounded-full bg-slate-100 mx-auto mb-4 flex items-center justify-center text-sm font-semibold text-slate-900">
                  {step.number}
                </div>
                <h4 className="text-base font-semibold text-slate-900 mb-2">{step.title}</h4>
                <p className="text-sm text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showTipsModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold text-slate-900">Productivity Tips & Tricks</h2>
                <button
                  onClick={() => setShowTipsModal(false)}
                  className="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-100 rounded-lg transition-colors duration-200"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-4">
                <div className="border border-slate-200 rounded-lg p-4 bg-slate-50 hover:shadow-sm transition-shadow duration-200">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-slate-200 flex items-center justify-center flex-shrink-0 text-slate-600 font-semibold">
                      1
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-slate-900 mb-1">Set Clear Goals</h3>
                      <p className="text-sm text-slate-600">
                        Break down large projects into smaller, manageable tasks. Use our priority system to focus on
                        what matters most.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border border-slate-200 rounded-lg p-4 bg-slate-50 hover:shadow-sm transition-shadow duration-200">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-slate-200 flex items-center justify-center flex-shrink-0 text-slate-600 font-semibold">
                      2
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-slate-900 mb-1">Time Blocking</h3>
                      <p className="text-sm text-slate-600">
                        Dedicate specific time blocks to different types of tasks. This helps maintain focus and
                        prevents multitasking.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border border-slate-200 rounded-lg p-4 bg-slate-50 hover:shadow-sm transition-shadow duration-200">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-slate-200 flex items-center justify-center flex-shrink-0 text-slate-600 font-semibold">
                      3
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-slate-900 mb-1">Daily Review</h3>
                      <p className="text-sm text-slate-600">
                        End each day with a quick review of completed tasks and plan for tomorrow. This builds momentum
                        and accountability.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border border-slate-200 rounded-lg p-4 bg-slate-50 hover:shadow-sm transition-shadow duration-200">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-slate-200 flex items-center justify-center flex-shrink-0 text-slate-600 font-semibold">
                      4
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-slate-900 mb-1">The 2-Minute Rule</h3>
                      <p className="text-sm text-slate-600">
                        If a task takes less than 2 minutes, do it immediately. This prevents small tasks from piling
                        up.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border border-slate-200 rounded-lg p-4 bg-slate-50 hover:shadow-sm transition-shadow duration-200">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-slate-200 flex items-center justify-center flex-shrink-0 text-slate-600 font-semibold">
                      5
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-slate-900 mb-1">Mindful Breaks</h3>
                      <p className="text-sm text-slate-600">
                        Take short breaks between tasks to maintain mental clarity. Use techniques like deep breathing
                        or stretching.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border border-slate-200 rounded-lg p-4 bg-slate-50 hover:shadow-sm transition-shadow duration-200">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-slate-200 flex items-center justify-center flex-shrink-0 text-slate-600 font-semibold">
                      6
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-slate-900 mb-1">Track Your Progress</h3>
                      <p className="text-sm text-slate-600">
                        Regularly review your task completion patterns. Use our dashboard to visualize your productivity
                        trends.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 text-center">
                <button
                  onClick={() => setShowTipsModal(false)}
                  className="px-6 py-2.5 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors duration-200"
                >
                  Got it! Let's get productive
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}

export default Dashboard
