import React, { useState, useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { THREE_THINGS } from '../../../data/landing/constants.js'
import threeThings1 from '../../../assets/landing/threeThings1.png'

gsap.registerPlugin(ScrollTrigger)

export default function ThreeThings() {
  const [activeIndex, setActiveIndex] = useState(0)
  const sectionRef = useRef(null)
  const contentRef = useRef(null)

  const activeTab = THREE_THINGS.tabs[activeIndex]

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.tt-heading',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: '.tt-heading', start: 'top 85%', once: true },
        }
      )
      gsap.fromTo(
        '.tt-tabs',
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.1,
          scrollTrigger: { trigger: '.tt-tabs', start: 'top 85%', once: true },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  // Animate content on tab change
  useEffect(() => {
    if (!contentRef.current) return
    gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }
    )
  }, [activeIndex])

  // Auto-rotate tabs every 3 seconds, resetting the timer when activeIndex changes
  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % THREE_THINGS.tabs.length)
    }, 5000)
    return () => clearTimeout(timer)
  }, [activeIndex])

  return (
    <section ref={sectionRef} id={THREE_THINGS.sectionId} className="bg-white py-20 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Title */}
        <h2 className="tt-heading section-title-ins text-center mb-10">{THREE_THINGS.sectionTitle}</h2>

        {/* Tabs */}
        <div className="tt-tabs grid grid-cols-3 rounded-sm overflow-hidden mb-8">
          {THREE_THINGS.tabs.map((tab, i) => (
            <button
              key={tab.id}
              onClick={() => setActiveIndex(i)}
              className="py-7 px-4 text-center transition-colors duration-200 text-[0.8rem] sm:text-[1.2rem]"
              style={{
                background: activeIndex === i
                  ? '#165D7D'
                  : i === 1
                    ? '#1e7090'
                    : '#2a8aad',
                color: '#fff',
                fontFamily: 'Fraunces, serif',
                fontWeight: 400,
                letterSpacing: '0.01em',
                borderRight: i < 2 ? '1px solid rgba(255,255,255,0.2)' : 'none',
                opacity: activeIndex === i ? 1 : 0.82,
                cursor: 'pointer',
                border: 'none',
                outline: 'none',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div ref={contentRef} className="flex min-h-[640px] py-3 md:min-h-[360px] flex-col md:flex-row gap-12 items-center md:items-start px-2">
          {/* Left text */}
          <div className="flex-1 max-w-xl">
            <p className="mulish text-gray-600 mb-6" style={{ fontSize: '0.95rem' }}>
              {activeTab.body}
            </p>
            <p className="mb-4" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: '1.05rem', lineHeight: 1.4, color: '#000', whiteSpace: 'pre-line' }}>
              {activeTab.highlight}
            </p>
            <p className="mulish mb-3" style={{ fontWeight: 400, color: '#000' }}>{activeTab.subheading}</p>
            <div className="flex gap-10 mb-4">
              <ul className="flex flex-col gap-1">
                {activeTab.listLeft.map((item, i) => (
                  <li key={i} className="mulish text-gray-700 list-disc list-inside" style={{ fontSize: '0.9rem' }}>{item}</li>
                ))}
              </ul>
              <ul className="flex flex-col gap-1">
                {activeTab.listRight.map((item, i) => (
                  <li key={i} className="mulish text-gray-700 list-disc list-inside" style={{ fontSize: '0.9rem' }}>{item}</li>
                ))}
              </ul>
            </div>
            <p className="mulish text-gray-500" style={{ fontSize: '0.85rem' }}>{activeTab.footer}</p>
          </div>

          {/* Right image */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <img
              src={activeTab.image}
              alt={activeTab.label}
              className="w-full max-w-sm rounded-lg object-cover"
              style={{ maxHeight: 320 }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
