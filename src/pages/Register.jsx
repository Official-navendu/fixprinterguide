import React, { useState, useEffect, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  User,
  Mail,
  Lock,
  UserPlus,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  Check
} from 'lucide-react'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { registerUser } from '../services/apiService'
import { saveStoredUser } from '../utils/authStorage'
import { useNoIndex } from '../hooks/useNoIndex'

export function Register() {
  useNoIndex()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    document.title = 'Create Your Account | FixPrinterGuide'
  }, [])

  const passwordStrength = useMemo(() => {
    if (!password) return null
    let score = 0
    if (password.length >= 6) score += 1
    if (password.length >= 10) score += 1
    if (/[A-Z]/.test(password) && /[0-9]/.test(password)) score += 1
    if (score <= 1) return { label: 'Weak', color: 'bg-red-500', text: 'text-red-700', width: 'w-1/3' }
    if (score === 2) return { label: 'Fair', color: 'bg-[#E5C690]', text: 'text-[#183630]', width: 'w-2/3' }
    return { label: 'Strong', color: 'bg-[#183630]', text: 'text-[#183630]', width: 'w-full' }
  }, [password])

  const handleRegister = async (e) => {
    e.preventDefault()
    if (isSubmitting) return
    setError('')
    setSuccess('')

    if (!fullName.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      setError('Please fill in all required fields.')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match. Please try again.')
      return
    }

    if (!acceptTerms) {
      setError('Please accept the Terms & Conditions and Privacy Policy to continue.')
      return
    }

    setIsSubmitting(true)
    const nameParts = fullName.trim().split(/\s+/)
    const firstName = nameParts[0] || ''
    const lastName = nameParts.slice(1).join(' ')

    try {
      const authResult = await registerUser({
        name: fullName.trim(),
        firstName,
        lastName,
        email: email.trim(),
        password
      })

      if (!authResult.success) {
        setError(authResult.error || 'Unable to create account right now. Please try again.')
        setIsSubmitting(false)
        return
      }

      saveStoredUser(authResult.user)
      setSuccess('Account created successfully! Redirecting to your account...')
      setTimeout(() => {
        navigate('/account')
      }, 900)
    } catch (err) {
      console.error('Registration processing error:', err)
      setError('Unable to create account right now. Please try again.')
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
              Create Your Account
            </h1>
            <p className="text-sm text-neutral-700 font-normal">
              Join FixPrinterGuide to manage your shopping experience.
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

              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <label htmlFor="reg-fullname" className="block text-xs font-bold text-[#183630] uppercase tracking-wider mb-1.5">
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#183630] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="reg-fullname"
                      type="text"
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E3DAC9] hover:border-[#183630]/40 text-sm text-[#183630] placeholder:text-neutral-500 focus:outline-none focus:border-[#183630] focus:ring-1 focus:ring-[#183630]/20 focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="reg-email" className="block text-xs font-bold text-[#183630] uppercase tracking-wider mb-1.5">
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#183630] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="reg-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E3DAC9] hover:border-[#183630]/40 text-sm text-[#183630] placeholder:text-neutral-500 focus:outline-none focus:border-[#183630] focus:ring-1 focus:ring-[#183630]/20 focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="reg-password" className="block text-xs font-bold text-[#183630] uppercase tracking-wider mb-1.5">
                    Password <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#183630] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="reg-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E3DAC9] hover:border-[#183630]/40 text-sm text-[#183630] placeholder:text-neutral-500 focus:outline-none focus:border-[#183630] focus:ring-1 focus:ring-[#183630]/20 focus:bg-white transition-colors"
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

                  {passwordStrength && (
                    <div className="mt-2 space-y-1">
                      <div className="h-1.5 w-full bg-[#E3DAC9]/50 rounded-full overflow-hidden">
                        <div className={`h-full transition-all duration-300 ${passwordStrength.color} ${passwordStrength.width}`} />
                      </div>
                      <p className="text-[11px] text-neutral-600">
                        Password strength: <span className={`font-bold ${passwordStrength.text}`}>{passwordStrength.label}</span>
                      </p>
                    </div>
                  )}
                </div>

                <div>
                  <label htmlFor="reg-confirm-password" className="block text-xs font-bold text-[#183630] uppercase tracking-wider mb-1.5">
                    Confirm Password <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#183630] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="reg-confirm-password"
                      type={showConfirmPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter your password"
                      className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E3DAC9] hover:border-[#183630]/40 text-sm text-[#183630] placeholder:text-neutral-500 focus:outline-none focus:border-[#183630] focus:ring-1 focus:ring-[#183630]/20 focus:bg-white transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-neutral-600 hover:text-[#183630] cursor-pointer"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <label className="flex items-start gap-2.5 text-xs text-neutral-700 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={acceptTerms}
                    onChange={(e) => setAcceptTerms(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#183630] mt-0.5 shrink-0"
                  />
                  <span className="leading-relaxed">
                    I agree to the{' '}
                    <Link to="/terms-and-conditions" className="text-[#183630] font-semibold underline decoration-[#E5C690] underline-offset-2">
                      Terms &amp; Conditions
                    </Link>{' '}
                    and{' '}
                    <Link to="/privacy-policy" className="text-[#183630] font-semibold underline decoration-[#E5C690] underline-offset-2">
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#183630] hover:bg-[#E5C690] disabled:bg-neutral-300 disabled:cursor-not-allowed text-white hover:text-[#183630] font-semibold text-xs uppercase tracking-wider transition-colors duration-200 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Creating Account...</span>
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-4 h-4" />
                      <span>Create Account</span>
                    </>
                  )}
                </button>
              </form>

              <div className="mt-6 pt-5 border-t border-[#E3DAC9] text-center text-xs text-neutral-700">
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="text-[#183630] font-bold underline decoration-[#E5C690] decoration-2 underline-offset-2 hover:text-[#183630]/80"
                >
                  Sign In
                </Link>
              </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
