import React, { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { BUILT_FOR_ADVISORS } from '../../../data/home/constants.js'
import builtFor1 from '../../../assets/home/builtFor1.png'
import builtForbg from '../../../assets/home/builtForbg.png'

gsap.registerPlugin(ScrollTrigger)

export default function BuiltForAdvisors() {
  const sectionRef = useRef(null)
  const imgCardRef = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgCardRef.current,
        { opacity: 0, x: -30 },
        {
          opacity: 1, x: 0, duration: 0.95, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
        }
      )
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: 0.15,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden min-h-[520px]"
      aria-label="Built For Financial Advisors And Wealth Professionals"
    >
      {/* Full-bleed background image with dark overlay */}
      <div className="absolute inset-0">
        <img
          src={builtFor1}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center lg:hidden"
        />
        <img
          src={builtForbg}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center hidden lg:block"
        />
        <div className="absolute inset-0 bg-black/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-16">

          {/* Foreground image card */}
          <div
            ref={imgCardRef}
            className="flex-shrink-0 w-full lg:w-[340px] overflow-hidden rounded-md justify-center "
          >
            <img
              src={builtFor1}
              alt="Financial advisors in a meeting"
              className="w-full h-auto object-cover max-h-[420px] object-center block sm:hidden lg:block"
            />
            <img
              src={builtForbg}
              alt="Financial advisors in a meeting"
              className="w-full h-auto object-cover max-h-[420px] object-center hidden sm:block lg:hidden"
            />
          </div>

          {/* Text */}
          <div ref={textRef} className="flex-1 lg:max-w-2xl">
            <h2 className="mb-4 section-title font-normal lg:text-[26px] text-[1.625rem] leading-tight text-white">
              {BUILT_FOR_ADVISORS.title}
            </h2>

            {/* Decorative underline */}
            <div className="w-[260px] h-px bg-white mb-7 opacity-60" aria-hidden="true" />

            {BUILT_FOR_ADVISORS.paragraphs.map((p, i) => (
              <p
                key={i}
                className={`body-text text-white/85 ${
                  i < BUILT_FOR_ADVISORS.paragraphs.length - 1 ? 'mb-5' : ''
                }`}
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
