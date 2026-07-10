import React from 'react'
import { FOOTER } from '../../../data/landing/constants.js'
import { BRAND } from '../../../data/common/constants.js'
import { scrollToSection } from '../../../lib/helpers.js'
import logo from '../../../assets/home/logo.png'

export default function Footer() {
  function handleNavClick(e, href) {
    e.preventDefault()
    scrollToSection(href)
  }

  return (
    <footer className="w-full bg-white pt-14 pb-8 border-t border-gray-100" aria-label="Footer">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Logo row */}
        <div className="mb-8 flex justify-center sm:justify-start">
          <a href="/" className="inline-flex items-center gap-2 no-underline" aria-label="Advisor Growth Home">
            <img src={logo} alt="Advisor Growth Logo" className="h-8 w-8 sm:h-10 sm:w-10 object-contain" />
            <span className="font-['Inter',sans-serif] font-semibold text-[1.75rem] sm:text-4xl tracking-[-0.01em] bg-[linear-gradient(to_bottom,#D3D3D3_24%,#ECECEC_65%,#FFFFFF_100%)] text-transparent bg-clip-text drop-shadow-sm">
              {BRAND.name}
            </span>
          </a>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 pt-8 border-t border-gray-100">
          
          {/* Nav links */}
          <nav className="flex items-center justify-center sm:justify-start gap-x-6 gap-y-4 flex-wrap" aria-label="Footer navigation">
            {FOOTER.navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="font-['Inter',sans-serif] font-normal text-[15px] text-[#444] no-underline hover:text-black transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Legal Links */}
          <div className="flex items-center justify-center gap-6">
            {FOOTER.legalLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-['Inter',sans-serif] font-normal text-[15px] text-[#444] no-underline hover:text-black transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-8 text-center sm:text-left">
          <p className="font-['Inter',sans-serif] font-light text-[13px] text-[#999]">
            {FOOTER.copyright}
          </p>
        </div>

      </div>
    </footer>
  )
}
