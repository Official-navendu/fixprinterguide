import React, { useEffect, useRef } from 'react'
import { useCart } from '../../context/CartContext'
import { User, LogIn, UserPlus, LogOut, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getStoredUser, clearStoredUser } from '../../utils/authStorage'
import { cn } from '../../utils/cn'

export function AccountDropdown({ buttonClassName }) {
  const { isAccountOpen, setIsAccountOpen } = useCart()
  const containerRef = useRef(null)

  const user = getStoredUser()

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        containerRef.current &&
        containerRef.current.offsetParent !== null &&
        !containerRef.current.contains(e.target)
      ) {
        setIsAccountOpen(false)
      }
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isAccountOpen) {
        setIsAccountOpen(false)
      }
    }
    if (isAccountOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isAccountOpen, setIsAccountOpen])

  const handleLogout = () => {
    clearStoredUser()
    setIsAccountOpen(false)
    window.location.href = '/login'
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsAccountOpen((prev) => !prev)}
        aria-label="Account"
        aria-expanded={isAccountOpen}
        aria-haspopup="menu"
        title="Account"
        className={cn(
          'text-[#183630] hover:bg-[#E3DAC9]/45 rounded-lg transition-colors cursor-pointer flex items-center justify-center',
          isAccountOpen && 'bg-[#E3DAC9]/50',
          buttonClassName
        )}
      >
        <User className="w-5 h-5 stroke-[1.75]" />
      </button>

      {isAccountOpen && (
        <div
          role="menu"
          aria-label="Account menu"
          className="absolute right-0 top-full mt-2.5 w-60 bg-white rounded-xl shadow-xl shadow-[#183630]/15 border border-[#E3DAC9] overflow-hidden z-[55] font-['Manrope',sans-serif]"
        >
          {user ? (
            <>
              <div className="px-4 py-3 border-b border-[#E3DAC9] bg-[#FAF8F4]">
                <p className="text-xs font-extrabold text-[#183630] truncate">
                  {user.name || user.firstName || 'User Account'}
                </p>
                <p className="text-[11px] text-neutral-600 font-medium truncate mt-0.5">
                  {user.email}
                </p>
              </div>

              <div className="p-1.5 space-y-0.5">
                <Link
                  to="/account"
                  role="menuitem"
                  onClick={() => setIsAccountOpen(false)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-semibold text-[#183630] hover:bg-[#E3DAC9]/45 transition-colors group"
                >
                  <span className="flex items-center gap-2.5">
                    <User className="w-4 h-4 text-[#183630]" aria-hidden="true" />
                    <span>My Account</span>
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-neutral-500 group-hover:text-[#183630] group-hover:translate-x-0.5 transition-all" />
                </Link>

                <button
                  type="button"
                  role="menuitem"
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-xs font-semibold text-red-700 hover:bg-red-50 transition-colors text-left cursor-pointer"
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>
            </>
          ) : (
            <div className="p-1.5 space-y-0.5">
              <Link
                to="/login"
                role="menuitem"
                onClick={() => setIsAccountOpen(false)}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-semibold text-[#183630] hover:bg-[#E3DAC9]/45 transition-colors group"
              >
                <span className="flex items-center gap-2.5">
                  <LogIn className="w-4 h-4 text-[#183630]" aria-hidden="true" />
                  <span>Sign In as Guest</span>
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-neutral-500 group-hover:text-[#183630] group-hover:translate-x-0.5 transition-all" />
              </Link>

              <Link
                to="/register"
                role="menuitem"
                onClick={() => setIsAccountOpen(false)}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-semibold text-[#183630] hover:bg-[#E3DAC9]/45 transition-colors group"
              >
                <span className="flex items-center gap-2.5">
                  <UserPlus className="w-4 h-4 text-[#183630]" aria-hidden="true" />
                  <span>Create Account</span>
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-neutral-500 group-hover:text-[#183630] group-hover:translate-x-0.5 transition-all" />
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
