import React, { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { TRUST_QUOTE } from '../../../data/home/constants.js'

gsap.registerPlugin(ScrollTrigger)

export default function TrustQuote() {
  const sectionRef = useRef(null)
  const eyebrowRef = useRef(null)
  const quoteRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
        }
      )
      gsap.fromTo(
        quoteRef.current,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          delay: 0.15,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white flex flex-col items-center justify-center py-20 lg:py-28"
      aria-label="Trust Quote"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-10 md:gap-14 lg:gap-24 items-center lg:items-start">
          {/* Left: eyebrow */}
          <div ref={eyebrowRef} className="text-center w-full lg:w-[180px] lg:flex-shrink-0 max-w-3xl lg:max-w-none">
            <p className="section-title lg:text-start lg:text-[26px] text-[1.625rem] leading-[1.35] text-[#111]">
              {TRUST_QUOTE.eyebrow}
            </p>
          </div>

          {/* Right: quote + attribution */}
          <div ref={quoteRef} className="w-full max-w-3xl lg:flex-1 lg:max-w-2xl">
            <blockquote>
              <p className="text-center lg:text-left quote-text mb-6 text-xl">
                {TRUST_QUOTE.quote}
              </p>
              <footer>
                <cite className="not-italic font-['Inter',sans-serif] text-sm text-[#444] flex items-center gap-2.5 justify-end">
                  <span className="inline-block w-7 h-px bg-[#444]" aria-hidden="true" />
                  {TRUST_QUOTE.attribution}
                </cite>
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}
