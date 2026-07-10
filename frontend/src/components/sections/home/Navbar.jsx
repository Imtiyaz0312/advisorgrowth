import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { NAV_LINKS } from '../../../data/home/constants.js'
import { BRAND } from '../../../data/common/constants.js'
import { scrollToSection } from '../../../lib/helpers.js'
import PrimaryButton from '../../ui/PrimaryButton.jsx'

// Inline SVG X-mark logo icon matching screenshot
function LogoIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* X-mark shape in teal */}
      <path
        d="M4 4L14 14M14 14L24 4M14 14L4 24M14 14L24 24"
        stroke="#165D7D"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Navbar() {
  const navRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)

  // Fade-in on mount
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        { opacity: 0, y: -12 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }
      )
    }, navRef)
    return () => ctx.revert()
  }, [])

  function handleNavClick(e, href) {
    e.preventDefault()
    setMenuOpen(false)
    scrollToSection(href)
  }

  return (
    <header
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100"
      style={{ height: 'var(--navbar-height)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        {/* Logo */}
        <a
          href="/"
          className="flex items-center gap-2 no-underline"
          aria-label="Advisor Growth Home"
        >
          <img src={BRAND.logo} alt="Logo" className='w-8 h-8'/>
          <span className="logo-text">{BRAND.name}</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="nav-link"
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:block">
          <PrimaryButton
            label="Let's Connect"
            href="#results"
            onClick={(e) => handleNavClick(e, '#results')}
          />
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col justify-center gap-[5px] w-8 h-8 cursor-pointer"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span
            className={`block h-0.5 w-6 bg-black transition-all duration-200 ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`}
          />
          <span
            className={`block h-0.5 w-6 bg-black transition-all duration-200 ${menuOpen ? 'opacity-0' : ''}`}
          />
          <span
            className={`block h-0.5 w-6 bg-black transition-all duration-200 ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-lg">
          <nav className="flex flex-col px-6 py-4 gap-4" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="nav-link py-2 border-b border-gray-50"
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2">
              <PrimaryButton
                label="Let's Connect"
                href="#results"
                onClick={(e) => handleNavClick(e, '#results')}
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
