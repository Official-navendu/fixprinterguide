import React from 'react'
import { cn } from '../../utils/cn'

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  icon: Icon,
  iconPosition = 'left',
  ...props
}) {
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#E5C690] focus:ring-offset-2 active:scale-[0.98] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none'

  const variants = {
    primary: 'bg-[#183630] hover:bg-[#E5C690] text-white hover:text-[#183630] shadow-sm shadow-[#183630]/15 hover:shadow-md hover:shadow-[#E5C690]/25 border border-transparent',
    secondary: 'bg-[#E3DAC9] hover:bg-[#E5C690] text-[#183630] shadow-sm border border-[#E3DAC9] hover:border-[#E5C690]',
    outline: 'border-2 border-[#183630] text-[#183630] hover:bg-[#E5C690] hover:border-[#E5C690] hover:text-[#183630] bg-transparent',
    white: 'bg-white text-[#183630] hover:bg-[#E5C690] hover:text-[#183630] shadow-sm border border-[#E3DAC9]',
    dark: 'bg-[#183630] text-white hover:bg-[#E5C690] hover:text-[#183630] shadow-sm border border-[#E5C690]/40 hover:border-[#E5C690]',
    ghost: 'text-[#183630] hover:bg-[#E3DAC9]/50 hover:text-[#183630] bg-transparent'
  }

  const sizes = {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-sm px-5 py-2.5 gap-2',
    lg: 'text-base px-7 py-3.5 gap-2.5'
  }

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0" />}
    </button>
  )
}
