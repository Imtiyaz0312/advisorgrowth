import React, { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ADVISOR_FLYWHEEL } from '../../../data/landing/constants.js'

gsap.registerPlugin(ScrollTrigger)

export default function AdvisorGrowthFlywheel() {
  const sectionRef = useRef(null)
  const lineRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Scrubbed progress line
      gsap.to(lineRef.current, {
        height: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: '.flywheel-timeline',
          start: 'top 60%',
          end: 'bottom 60%',
          scrub: true,
        },
      })

      // Node active state on scroll
      const nodes = sectionRef.current.querySelectorAll('.flywheel-node')
      nodes.forEach((node) => {
        ScrollTrigger.create({
          trigger: node,
          start: 'top 60%',
          toggleClass: 'active',
        })
      })

      // Left sticky text fade in
      gsap.fromTo(
        '.flywheel-left',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="process" className="py-16 px-4 bg-white lg:py-24 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-12 lg:flex-row lg:gap-0">

        {/* Left — sticky */}
        <div className="flywheel-left flex-1 lg:sticky lg:top-32 lg:h-fit lg:pr-16 lg:pt-8 lg:min-w-[380px]">
          <h2 className="section-title-ins mb-4" style={{ fontSize: '2rem' }}>
            {ADVISOR_FLYWHEEL.title}
          </h2>
          <p className="mulish text-gray-500 mb-2">{ADVISOR_FLYWHEEL.body1}</p>
          <p className="mulish text-gray-500">{ADVISOR_FLYWHEEL.body2}</p>
        </div>

        {/* Right — scrollable timeline */}
        <div className="flex-[1.2] relative pt-4 pb-12 lg:pt-8">
          <div className="flywheel-timeline relative flex flex-col gap-10 lg:gap-16 pb-8">

            {/* Background line */}
            <div className="absolute left-[18px] top-0 bottom-0 w-px bg-gray-200 z-0 lg:left-[23px]" />
            {/* Animated progress line */}
            <div
              ref={lineRef}
              className="absolute left-[18px] top-0 w-px bg-[#165D7D] z-[1] lg:left-[23px]"
              style={{ height: '0%' }}
            />

            {ADVISOR_FLYWHEEL.steps.map((step) => (
              <div
                key={step.num}
                className="flywheel-node relative z-[2] flex gap-6 lg:gap-10
                  [&.active_.node-circle]:border-[#165D7D]
                  [&.active_.node-circle]:text-[#165D7D]"
              >
                {/* Node circle */}
                <div
                  className="node-circle flex-shrink-0 w-9 h-9 rounded-full bg-white border border-gray-300 flex items-center justify-center transition-all duration-300 lg:w-12 lg:h-12"
                  style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.75rem', fontWeight: 400, color: '#888' }}
                >
                  {step.num}
                </div>

                {/* Card */}
                <div
                  className="flex-1 bg-white border border-gray-100 rounded-xl px-6 py-5"
                  style={{ boxShadow: '0 1px 16px rgba(0,0,0,0.06)' }}
                >
                  <h4
                    style={{ fontFamily: 'Instrument Serif, serif', fontWeight: 500, fontSize: '1.05rem', color: '#000', marginBottom: '0.4rem' }}
                  >
                    {step.title}
                  </h4>
                  <p className="mulish text-gray-500" style={{ fontSize: '0.875rem', lineHeight: 1.65 }}>
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
