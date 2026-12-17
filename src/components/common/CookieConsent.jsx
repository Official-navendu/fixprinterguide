import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Cookie, Settings2, X } from 'lucide-react'

const CONSENT_STORAGE_KEY = 'fixprinterguide_cookie_consent'

export function CookieConsent() {
  const [visible, setVisible] = useState(false)
  const [showPreferences, setShowPreferences] = useState(false)
  const [functionalEnabled, setFunctionalEnabled] = useState(true)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_STORAGE_KEY)
      if (!saved) {
        setVisible(true)
      }
    } catch (e) {
      setVisible(false)
    }
  }, [])

  const savePreference = (functional) => {
    try {
      localStorage.setItem(
        CONSENT_STORAGE_KEY,
        JSON.stringify({
          essential: true,
          functional,
          updatedAt: new Date().toISOString()
        })
      )
    } catch (e) {
      // Storage unavailable
    }
    setVisible(false)
    setShowPreferences(false)
  }

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-50 bg-white border border-[#E3DAC9] rounded-2xl shadow-xl shadow-[#183630]/15 p-5 font-['Manrope',sans-serif]"
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex items-center gap-2">
          <Cookie className="w-4 h-4 text-[#183630]" aria-hidden="true" />
          <h2 className="text-sm font-bold text-[#183630]">Cookie &amp; Storage Preferences</h2>
        </div>
        <button
          type="button"
          onClick={() => savePreference(false)}
          aria-label="Reject non-essential storage and close"
          className="p-1 text-neutral-400 hover:text-[#183630] rounded-lg cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="text-xs text-neutral-600 leading-relaxed mb-3">
        FixPrinterGuide uses essential browser storage to support your shopping cart, checkout, and account session, plus optional functional preferences such as your saved wishlist. We do not use third-party advertising pixels.{' '}
        <Link
          to="/cookie-policy"
          className="text-[#183630] font-semibold underline decoration-[#E5C690] decoration-2 underline-offset-2"
        >
          Read our Cookie Policy
        </Link>
        .
      </p>

      {showPreferences && (
        <div className="mb-4 p-3 rounded-xl bg-[#FAF8F4] border border-[#E3DAC9] space-y-2.5 text-xs">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-bold text-[#183630]">Essential Storage</p>
              <p className="text-[11px] text-neutral-500">Required for cart, checkout, and session security.</p>
            </div>
            <span className="text-[11px] font-semibold text-[#183630] bg-[#E3DAC9]/60 px-2 py-0.5 rounded">
              Always Active
            </span>
          </div>

          <label className="flex items-center justify-between gap-3 pt-2 border-t border-[#E3DAC9]/70 cursor-pointer">
            <div>
              <p className="font-bold text-[#183630]">Functional Preferences</p>
              <p className="text-[11px] text-neutral-500">Remembers wishlist items and display preferences.</p>
            </div>
            <input
              type="checkbox"
              checked={functionalEnabled}
              onChange={(e) => setFunctionalEnabled(e.target.checked)}
              className="w-4 h-4 accent-[#183630] cursor-pointer"
            />
          </label>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => savePreference(true)}
          className="flex-1 min-w-[110px] px-3.5 py-2 rounded-lg bg-[#183630] hover:bg-[#E5C690] text-white hover:text-[#183630] text-xs font-semibold transition-colors cursor-pointer"
        >
          Accept All
        </button>
        <button
          type="button"
          onClick={() => savePreference(false)}
          className="flex-1 min-w-[110px] px-3.5 py-2 rounded-lg bg-white hover:bg-[#E3DAC9]/35 border border-[#E3DAC9] text-[#183630] text-xs font-semibold transition-colors cursor-pointer"
        >
          Reject Non-Essential
        </button>
        {showPreferences ? (
          <button
            type="button"
            onClick={() => savePreference(functionalEnabled)}
            className="w-full px-3.5 py-2 rounded-lg bg-[#E5C690] hover:bg-[#183630] text-[#183630] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            Save Preferences
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setShowPreferences(true)}
            className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold text-[#183630] hover:bg-[#E3DAC9]/30 transition-colors cursor-pointer"
          >
            <Settings2 className="w-3.5 h-3.5" />
            <span>Preferences</span>
          </button>
        )}
      </div>
    </div>
  )
}
