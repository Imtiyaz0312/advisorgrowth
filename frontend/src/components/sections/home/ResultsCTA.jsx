import React, { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { RESULTS_CTA } from '../../../data/home/constants.js'
import PrimaryButton from '../../ui/PrimaryButton.jsx'
import { scrollToSection } from '../../../lib/helpers.js'
import resultsCta1 from '../../../assets/home/resultsCta1.png'

gsap.registerPlugin(ScrollTrigger)

export default function ResultsCTA() {
  const sectionRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.95, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  function handleCTA(e) {
    e.preventDefault()
    scrollToSection('#results')
  }

  return (
    <section
      ref={sectionRef}
      id={RESULTS_CTA.sectionId}
      className="relative w-full overflow-hidden min-h-[520px]"
      aria-label="The Results You Can Expect"
    >
      {/* Background image + dark overlay */}
      <div className="absolute inset-0  ">
        <img
          src={resultsCta1}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* Centered content */}
      <div className="relative z-10 flex items-center justify-center min-h-[520px] px-4 sm:px-6 lg:px-8 py-24">
        <div ref={contentRef} className="text-center max-w-3xl">
          <h2 className="section-title font-normal text-4xl leading-tight text-white mb-7">
            {RESULTS_CTA.title}
          </h2>
          <p className="font-['Poppins',sans-serif] font-light text-[15px] leading-[1.8] text-white/85 mb-10">
            {RESULTS_CTA.body}
          </p>
          <PrimaryButton
            label={RESULTS_CTA.cta}
            href="#results"
            onClick={handleCTA}
          />
        </div>
      </div>
    </section>
  )
}
