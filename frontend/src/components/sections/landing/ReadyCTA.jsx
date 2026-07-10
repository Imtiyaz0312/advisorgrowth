import React, { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { READY_CTA } from '../../../data/landing/constants.js'
import PrimaryButton from '../../ui/PrimaryButton.jsx'
import readyCta1 from '../../../assets/landing/readyCta1.png'

gsap.registerPlugin(ScrollTrigger)

export default function ReadyCTA() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cta-left',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
        }
      )
      gsap.fromTo(
        '.cta-right',
        { opacity: 0, x: 40 },
        {
          opacity: 1, x: 0, duration: 0.9, ease: 'power3.out', delay: 0.15,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="results" className="bg-white py-20 px-4 lg:py-24 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-20">

        {/* Left */}
        <div className="cta-left flex-1">
          <h2 className="section-title-ins mb-4" style={{ fontSize: '2rem', lineHeight: 1.25 }}>
            {READY_CTA.title}
          </h2>
          <p className="mulish text-gray-500 mb-8">{READY_CTA.subtitle}</p>
          <PrimaryButton label={READY_CTA.buttonLabel} href="#" />
          <p className="mulish text-gray-400 mt-6 max-w-sm" style={{ fontSize: '0.85rem', lineHeight: 1.65 }}>
            {READY_CTA.supportingText}
          </p>
        </div>

        {/* Right */}
        <div className="cta-right flex-1 flex justify-center lg:justify-end">
          <img
            src={readyCta1}
            alt="Advisor Growth Session"
            className="w-full max-w-lg object-contain"
          />
        </div>
      </div>
    </section>
  )
}
