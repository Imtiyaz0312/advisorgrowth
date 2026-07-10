import React, { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { WHY_STRUGGLE } from '../../../data/landing/constants.js'

gsap.registerPlugin(ScrollTrigger)

// Inline SVG icons matching screenshot
function IconRefreshCw({ bg }) {
  return (
    <div className="flex items-center justify-center rounded-full w-16 h-16 border-2" style={{ background: bg }}>
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/>
        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
      </svg>
    </div>
  )
}
function IconSearch({ bg }) {
  return (
    <div className="flex items-center justify-center rounded-full w-16 h-16 border-2" style={{ background: bg }}>
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
      </svg>
    </div>
  )
}
function IconUserX({ bg }) {
  return (
    <div className="flex items-center justify-center rounded-full w-16 h-16 border-2" style={{ background: bg, border: '1px solid #eee' }}>
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/>
        <line x1="18" y1="8" x2="23" y2="13"/><line x1="23" y1="8" x2="18" y2="13"/>
      </svg>
    </div>
  )
}
function IconVolume2({ bg }) {
  return (
    <div className="flex items-center justify-center rounded-full w-16 h-16 border-2" style={{ background: bg }}>
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>
      </svg>
    </div>
  )
}
function IconFilter({ bg }) {
  return (
    <div className="flex items-center justify-center rounded-full w-16 h-16 border-2" style={{ background: bg }}>
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
      </svg>
    </div>
  )
}
function IconCrosshair({ bg }) {
  return (
    <div className="flex items-center justify-center rounded-full w-16 h-16 border-2" style={{ background: bg }}>
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><line x1="22" y1="12" x2="18" y2="12"/>
        <line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/>
        <line x1="12" y1="22" x2="12" y2="18"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>
    </div>
  )
}

const ICON_COMPONENTS = {
  RefreshCw: IconRefreshCw,
  Search: IconSearch,
  UserX: IconUserX,
  Volume2: IconVolume2,
  Filter: IconFilter,
  Crosshair: IconCrosshair,
}

export default function WhyStruggle() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.struggle-card',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.1,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.struggle-grid',
            start: 'top 85%',
            once: true,
          },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="bg-white pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <h2 className="section-title-ins text-center mb-3">{WHY_STRUGGLE.sectionTitle}</h2>
        <p className="mulish text-center text-gray-500 mb-14">{WHY_STRUGGLE.subtitle}</p>

        {/* Grid */}
        <div className="struggle-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_STRUGGLE.cards.map((card) => {
            const IconComp = ICON_COMPONENTS[card.icon]
            return (
              <div
                key={card.number}
                className="struggle-card relative bg-white rounded-2xl px-8 pt-6 pb-10 transition-all duration-300 hover:bg-[#165d7d]/5 hover:-translate-y-1.5 hover:scale-[1.02] shadow-sm hover:shadow-[0_2px_24px_rgba(0,0,0,0.07)] border-[1px] border-[#f0f0f0]"
              // style={{ boxShadow: '0 2px 24px rgba(0,0,0,0.07)', border: '1px solid #f0f0f0' }}
              >
                {/* Number badge */}
                <span
                  className="absolute top-5 left-5 text-xs text-gray-400"
                  style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, fontSize: '0.8rem' }}
                >
                  {card.number}
                </span>

                {/* Icon */}
                <div className="flex justify-center mb-5 mt-4">
                  <IconComp bg={card.iconBg} />
                </div>

                {/* Title */}
                <h3
                  className="text-center mb-2"
                  style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 600, fontSize: '1.2rem', color: '#000' }}
                >
                  {card.title}
                </h3>

                {/* Description */}
                <p
                  className="text-center mulish text-gray-500 max-w-[160px] mx-auto"
                  style={{ fontSize: '0.7rem', lineHeight: 1.6 }}
                >
                  {card.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
