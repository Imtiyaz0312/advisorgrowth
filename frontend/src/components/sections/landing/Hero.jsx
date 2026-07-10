import React, { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { HERO } from '../../../data/landing/constants.js'
import hero1 from '../../../assets/landing/hero1.png'
import { Landmark } from 'lucide-react'
import useIsMobile from '../../../hooks/useIsMobile.js'

// Lucide-style inline SVG icons
function UsersIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}
function SmileIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><path d="M8 13s1.5 2 4 2 4-2 4-2" /><line x1="9" y1="9" x2="9.01" y2="9" /><line x1="15" y1="9" x2="15.01" y2="9" />
    </svg>
  )
}
function BriefcaseIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  )
}
function BuildingIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 3v18M15 3v18M3 9h18M3 15h18" />
    </svg>
  )
}

const ICON_MAP = [UsersIcon, SmileIcon, BriefcaseIcon, Landmark]

export default function Hero() {
  const isMobile = useIsMobile(900)
  const sectionRef = useRef(null)
  const patternLeftRef = useRef(null)
  const patternRightRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Content animations
      gsap.fromTo(
        '.hero-animate',
        { opacity: 0, y: 36 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12 }
      )
      gsap.fromTo(
        '.hero-dashboard',
        { opacity: 0, x: 50 },
        { opacity: 1, x: 0, duration: 1, ease: 'power3.out', delay: 0.3 }
      )
      
      // Pattern animations
      gsap.fromTo(
        [patternLeftRef.current, patternRightRef.current],
        { opacity: 0 },
        { opacity: 1, duration: 1.2, delay: 0.4 }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative bg-white overflow-hidden flex items-center min-h-[90vh] 2xl:min-h-[80vh]"
      style={{ paddingTop: 'var(--navbar-height)'}}
    >
      <div className='my-auto'>
        {/* Top-left pattern */}
      <div
        ref={patternLeftRef}
        className="absolute -top-2 md:top-4 left-0 w-[245px] h-[245px] md:w-[325px] md:h-[325px] 2xl:w-[400px] 2xl:h-[400px] pointer-events-none select-none z-0"
        aria-hidden="true"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='28' height='28' viewBox='0 0 28 28' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M14 6 L22 14 L14 22 L6 14 Z' fill='%23f0f0f0' /%3E%3C/svg%3E")`,
          backgroundSize: '28px 28px',
          opacity: 0.9,
          clipPath: 'polygon(0 0, 100% 0, 0 100%)',
        }}
      />

      {/* Bottom-right pattern */}
      <div
        ref={patternRightRef}
        className="absolute -bottom-4 -right-2 w-[180px] h-[180px] md:w-[325px] md:h-[325px] 2xl:w-[400px] 2xl:h-[400px] pointer-events-none select-none z-0"
        aria-hidden="true"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='28' height='28' viewBox='0 0 28 28' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M14 6 L22 14 L14 22 L6 14 Z' fill='%23f0f0f0' /%3E%3C/svg%3E")`,
          backgroundSize: '28px 28px',
          opacity: 0.9,
          clipPath: 'polygon(100% 100%, 0 100%, 100% 0)',
        }}
      />

      {/* Content Container */}
      <div className="relative z-10 w-full px-6 lg:px-56 flex flex-col lg:flex-row items-center justify-between gap-12 py-16 lg:py-5">
        
        {/* Left Content */}
        <div className="flex-1 2xl:max-w-6xl">
          <h1 className="hero-animate instrument color-primary mb-4" style={{ fontSize: '2rem', lineHeight: 1.2 }}>
            {HERO.title}
          </h1>
          <p className="hero-animate mulish text-gray-500 mb-10" style={{ fontWeight: 300 }}>
            {HERO.subtitle}
          </p>

          {/* Referral row */}
          <div className="hero-animate grid grid-cols-2 md:grid-cols-4 lg:grid-cols-2 2xl:grid-cols-4 gap-4 md:gap-0 lg:gap-4 2xl:gap-0 py-2 mx-auto  divide-gray-200">
            {HERO.referrals.map((item, i) => {
              const Icon = ICON_MAP[i]
              return (
                <div key={i} className="flex flex-col items-start px-2  gap-2" style={{ minWidth: 100, maxWidth: 200 }}>
                  <Icon size={28}/>
                  <p className="mulish text-gray-600" style={{ fontSize: '0.78rem', lineHeight: 1.5, fontWeight: 300 }}>
                    {item.text}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Right Dashboard Image */}
        <div className="hero-dashboard flex-1 flex items-center justify-center w-full">
          <img
            src={hero1}
            alt="Growth Overview Dashboard"
            className="w-full max-w-2xl object-contain rounded-2xl shadow-2xl"
          />
        </div>
      </div>
      </div>
    </section>
  )
}