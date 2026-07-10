import React from 'react'

/**
 * PrimaryButton
 * Renders the teal pill button with arrow circle icon.
 * variant: 'dark' (default) | 'light' (white border/text)
 */
export default function PrimaryButton({ label, onClick, href, variant = 'dark', className = '' }) {
  const base =
    'inline-flex items-center gap-3 rounded-full px-4 py-2 font-inter font-medium text-[10px] sm:text-xs transition-all duration-200 cursor-pointer select-none'

  const styles =
    variant === 'dark'
      ? 'bg-[#165D7D] text-white hover:bg-[#124e6a]'
      : 'bg-transparent border border-white text-white hover:bg-white/10'

  const inner = (
    <span className={`${base} ${styles} ${className}`}>
      <span className="flex items-center justify-center w-8 h-6 rounded-full bg-white/20">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M3 8H13M13 8L9 4M13 8L9 12"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {label}
    </span>
  )

  if (href) {
    return (
      <a href={href} onClick={onClick}>
        {inner}
      </a>
    )
  }

  return (
    <button type="button" onClick={onClick}>
      {inner}
    </button>
  )
}
