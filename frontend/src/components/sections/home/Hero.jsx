import React, { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { HERO } from '../../../data/home/constants.js'
import PrimaryButton from '../../ui/PrimaryButton.jsx'
import { scrollToSection } from '../../../lib/helpers.js'
import hero1 from '../../../assets/home/hero2.jpeg'

export default function Hero() {
  const sectionRef = useRef(null)
  const cardRef = useRef(null)
  const imageRef = useRef(null)
  const dotPatternRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Card slides in from left
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, x: -40 },
        { opacity: 1, x: 0, duration: 1, ease: 'power3.out', delay: 0.25 }
      )
      // Image fades in
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, scale: 1.03 },
        { opacity: 1, scale: 1, duration: 1.1, ease: 'power3.out', delay: 0.1 }
      )
      // Dot pattern
      gsap.fromTo(
        dotPatternRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1.2, delay: 0.4 }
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
      className="relative w-full overflow-hidden bg-white md:min-h-[560px]"
      style={{ paddingTop: 'var(--navbar-height)' }}
      aria-label="Hero"
    >
      {/* Dot pattern background left */}
      <div
        ref={dotPatternRef}
        className="hidden md:block absolute top-0 left-0 w-[400px] h-[400px] lg:w-[420px] lg:h-[420px] pointer-events-none select-none z-0"
        aria-hidden="true"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M14 6 L22 14 L14 22 L6 14 Z' fill='%23f0f0f0' /%3E%3C/svg%3E")`,
          backgroundSize: '28px 28px',
          opacity: 0.9,
          clipPath: 'polygon(0 0, 90% 0, 0 90%)',
        }}
      />

      {/* Hero Image */}

      <div
        ref={imageRef}
        className="relative w-full h-[360px] md:h-auto md:absolute md:right-0 md:top-0 md:bottom-0 md:w-[58%] z-0"
      >
        <img
          src={hero1}
          alt="Financial advisor presenting strategy to team"
          className="w-full h-full object-cover object-top md:object-center"
        />
      </div>

      <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-stretch md:min-h-[490px] lg:min-h-[520px]">

          {/* Left: Content card wrapper */}

          <div className="relative z-10 flex w-full md:items-center md:w-[70%] lg:w-[65%] -mt-24 mb-12 md:mt-48 lg:mt-40 md:mb-0 md:py-12 lg:py-16 md:mx-10 lg:m-10">
            <div
              ref={cardRef}
              className="bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-6 sm:p-8 md:pt-5 md:pb-7 w-full max-w-3xl mx-auto md:mx-0 lg:max-h-[240px]"
            >
              <h1 className="hero-title text-2xl lg:text-4xl font-medium text-[#165D7D] mb-4 md:mb-6">
                {HERO.title}
              </h1>
              <p className="body-text text-black font-medium mb-6 md:mb-8 leading-relaxed max-w-2xl text-sm">
                {HERO.body}
              </p>
              <PrimaryButton
                label={HERO.cta}
                href="#results"
                onClick={handleCTA}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}