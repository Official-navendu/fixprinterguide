import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Mail,
  Lock,
  LogIn,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  Check,
  HelpCircle
} from 'lucide-react'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { loginUser } from '../services/apiService'
import { saveStoredUser } from '../utils/authStorage'
import { useNoIndex } from '../hooks/useNoIndex'

export function Login() {
  useNoIndex()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [showForgotHelp, setShowForgotHelp] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    document.title = 'Sign In | FixPrinterGuide'
  }, [])

  const handleLogin = async (e) => {
    e.preventDefault()
    if (isSubmitting) return
    setError('')
    setSuccess('')

    if (!email.trim() || !password.trim()) {
      setError('Please enter both your email address and password.')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }

    setIsSubmitting(true)

    try {
      const authResult = await loginUser({ email: email.trim(), password })

      if (!authResult.success) {
        setError(authResult.error || 'Invalid credentials. Please check your email and password.')
        setIsSubmitting(false)
        return
      }

      saveStoredUser(authResult.user)
      setSuccess('Signed in successfully! Redirecting to your account...')
      setTimeout(() => {
        navigate('/account')
      }, 900)
    } catch (err) {
      console.error('Login processing error:', err)
      setError('An error occurred while signing in. Please try again.')
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-neutral-800 flex flex-col font-['Manrope',sans-serif] selection:bg-[#E5C690] selection:text-[#183630]">
      <Navbar />

      <main className="flex-grow pt-36 sm:pt-40 lg:pt-44 pb-16 px-4 sm:px-6 flex items-center justify-center">
        <div className="w-full max-w-md bg-white rounded-2xl border border-[#E3DAC9] shadow-sm p-7 sm:p-9">
          <div className="mb-6">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#183630] tracking-tight mb-1">
              Welcome Back
            </h1>
            <p className="text-sm text-neutral-700 font-normal">
              Sign in to access your FixPrinterGuide account.
            </p>
          </div>

              {error && (
                <div
                  role="alert"
                  className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {success && (
                <div
                  role="status"
                  className="mb-5 p-3.5 rounded-xl bg-[#E5C690]/20 border border-[#183630] text-[#183630] text-xs font-semibold flex items-center gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{success}</span>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label htmlFor="login-email" className="block text-xs font-bold text-[#183630] uppercase tracking-wider mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#183630] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="login-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FAF8F4] border border-[#E3DAC9] hover:border-[#183630]/40 text-sm text-[#183630] placeholder:text-neutral-500 focus:outline-none focus:border-[#183630] focus:ring-1 focus:ring-[#183630]/20 focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="login-password" className="block text-xs font-bold text-[#183630] uppercase tracking-wider">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowForgotHelp((prev) => !prev)}
                      className="text-xs font-semibold text-[#183630] hover:underline decoration-[#E5C690] decoration-2 underline-offset-2 cursor-pointer"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#183630] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full pl-10 pr-11 py-3 rounded-xl bg-[#FAF8F4] border border-[#E3DAC9] hover:border-[#183630]/40 text-sm text-[#183630] placeholder:text-neutral-500 focus:outline-none focus:border-[#183630] focus:ring-1 focus:ring-[#183630]/20 focus:bg-white transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-neutral-600 hover:text-[#183630] cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {showForgotHelp && (
                  <div className="p-3.5 rounded-xl bg-[#FAF8F4] border border-[#E5C690] text-xs text-neutral-700 space-y-1.5">
                    <p className="font-bold text-[#183630] flex items-center gap-1.5">
                      <HelpCircle className="w-4 h-4 text-[#183630]" />
                      <span>Need help accessing your account?</span>
                    </p>
                    <p className="leading-relaxed">
                      Contact our support team at{' '}
                      <a href="mailto:support@fixprinterguide.com" className="text-[#183630] font-semibold underline">
                        support@fixprinterguide.com
                      </a>{' '}
                      or call{' '}
                      <a href="tel:+18882242072" className="text-[#183630] font-semibold underline">
                        +1 (888) 224-2072
                      </a>{' '}
                      for assistance with your account credentials.
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-between pt-0.5">
                  <label className="flex items-center gap-2 text-xs font-medium text-neutral-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded accent-[#183630]"
                    />
                    <span>Remember me on this device</span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#183630] hover:bg-[#E5C690] disabled:bg-neutral-300 disabled:cursor-not-allowed text-white hover:text-[#183630] font-semibold text-xs uppercase tracking-wider transition-colors duration-200 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Signing In...</span>
                    </>
                  ) : (
                    <>
                      <LogIn className="w-4 h-4" />
                      <span>Sign In</span>
                    </>
                  )}
                </button>
              </form>

              <div className="mt-6 pt-5 border-t border-[#E3DAC9] text-center text-xs text-neutral-700">
                New to FixPrinterGuide?{' '}
                <Link
                  to="/register"
                  className="text-[#183630] font-bold underline decoration-[#E5C690] decoration-2 underline-offset-2 hover:text-[#183630]/80"
                >
                  Create an account
                </Link>
              </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
