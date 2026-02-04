"use client"

import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import axiosInstance from "../api/axios"

const Login = () => {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })

  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  // Forgot Password Flow
  const [forgotMode, setForgotMode] = useState(false)
  const [step, setStep] = useState(1) // step1: email → step2: otp + newPassword

  const [otp, setOtp] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [successMsg, setSuccessMsg] = useState("")

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  // ---------------------------------------------
  // LOGIN
  // ---------------------------------------------
  const handleLogin = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const res = await axiosInstance.post("/api/auth/login", formData)

      localStorage.setItem("token", res.data.token)
      localStorage.setItem("user", JSON.stringify(res.data.user))

      navigate("/dashboard")
    } catch (err) {
      setError(err.response?.data?.message || "Login failed")
    } finally {
      setLoading(false)
    }
  }

  // ---------------------------------------------
  // FORGOT PASSWORD → STEP 1: SEND OTP
  // ---------------------------------------------
  const sendOtp = async (e) => {
    e.preventDefault()
    setError("")
    setSuccessMsg("")
    setLoading(true)

    try {
      await axiosInstance.post("/api/auth/forgot-password", {
        email: formData.email,
      })

      setSuccessMsg("If an account exists, an email has been sent.")
      setStep(2)
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send OTP")
    } finally {
      setLoading(false)
    }
  }

  // ---------------------------------------------
  // FORGOT PASSWORD → STEP 2: RESET PASSWORD
  // ---------------------------------------------
  const resetPassword = async (e) => {
    e.preventDefault()
    setError("")
    setSuccessMsg("")
    setLoading(true)

    try {
      await axiosInstance.post("/api/auth/reset-password", {
        email: formData.email,
        otp,
        newPassword,
      })

      setSuccessMsg("Password reset successful! You can now login.")
      setForgotMode(false)
      setStep(1)
      setOtp("")
      setNewPassword("")
    } catch (err) {
      setError(err.response?.data?.message || "Failed to reset password")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="max-w-md w-full mx-4">
        <div className="bg-white border border-slate-200 shadow-sm rounded-lg p-8">

          {/* HEADER */}
          {!forgotMode ? (
            <>
              <h2 className="text-2xl font-semibold text-center mb-2">Welcome Back</h2>
              <p className="text-center text-slate-600 text-sm mb-6">
                Sign in to your account
              </p>
            </>
          ) : (
            <>
              <h2 className="text-2xl font-semibold text-center mb-2">Reset Password</h2>
              <p className="text-center text-slate-600 text-sm mb-6">
                Follow the steps to reset your password
              </p>
            </>
          )}

          {/* ERRORS */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}

          {/* SUCCESS */}
          {successMsg && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm">
              {successMsg}
            </div>
          )}

          {/* ---------------------------------------------------------
              LOGIN FORM
          ---------------------------------------------------------- */}
          {!forgotMode && (
            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="text-sm mb-2 block">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 border rounded-lg"
                />
              </div>

              <div>
                <label className="text-sm mb-2 block">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 border rounded-lg"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-slate-900 text-white py-2.5 rounded-lg"
                disabled={loading}
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>
          )}

          {/* ---------------------------------------------------------
              FORGOT PASSWORD FLOW
          ---------------------------------------------------------- */}
          {forgotMode && (
            <div className="space-y-5">

              {/* STEP 1: ENTER EMAIL */}
              {step === 1 && (
                <form onSubmit={sendOtp} className="space-y-4">
                  <label className="text-sm font-medium">Enter Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-2 border rounded-lg"
                    value={formData.email}
                    name="email"
                    onChange={handleChange}
                    required
                  />

                  <button className="w-full bg-slate-900 text-white py-2 rounded-lg">
                    {loading ? "Sending OTP..." : "Send OTP"}
                  </button>
                </form>
              )}

              {/* STEP 2: OTP + NEW PASSWORD */}
              {step === 2 && (
                <form onSubmit={resetPassword} className="space-y-4">
                  <label className="text-sm font-medium">Enter OTP</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border rounded-lg"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    required
                  />

                  <label className="text-sm font-medium">New Password</label>
                  <input
                    type="password"
                    className="w-full px-4 py-2 border rounded-lg"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                  />

                  <button className="w-full bg-slate-900 text-white py-2 rounded-lg">
                    {loading ? "Resetting..." : "Reset Password"}
                  </button>
                </form>
              )}
            </div>
          )}

          {/* FOOTER LINKS */}
          <div className="mt-6 text-center">
            {!forgotMode ? (
              <button
                className="text-sm text-slate-700 hover:underline"
                onClick={() => setForgotMode(true)}
              >
                Forgot Password?
              </button>
            ) : (
              <button
                className="text-sm text-slate-700 hover:underline"
                onClick={() => {
                  setForgotMode(false)
                  setStep(1)
                }}
              >
                ← Back to Login
              </button>
            )}
          </div>

          {!forgotMode && (
            <p className="text-center text-sm text-slate-600 mt-4">
              Don’t have an account?{" "}
              <Link to="/signup" className="text-slate-900 font-medium">
                Create one
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Login
