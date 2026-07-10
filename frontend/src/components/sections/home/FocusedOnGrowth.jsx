import React, { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FOCUSED_ON_GROWTH } from '../../../data/home/constants.js'
import focusedGrowth1 from '../../../assets/home/focusedGrowth1.jpg'

gsap.registerPlugin(ScrollTrigger)

/* Three vertical image slices */
function ImageSlices() {
  return (
    <div className="relative flex items-start gap-4 w-[340px] sm:w-[420px] h-[460px] mx-auto lg:mx-0">
      
      {/* Slice 1 (Left - Shifted Down) */}
      <div className="relative flex-1 h-[380px] mt-[60px] rounded-lg overflow-hidden bg-gray-100 shadow-md">
        <img 
          src={focusedGrowth1} 
          alt="Team discussing growth" 
          className="absolute max-w-none w-[340px] sm:w-[420px] h-[460px] object-cover object-top top-[-60px] left-0"
        />
      </div>

      {/* Slice 2 (Center - Aligned Top to show face) */}
      <div className="relative flex-1 h-[380px] rounded-lg overflow-hidden bg-gray-100 shadow-md">
        <img 
          src={focusedGrowth1} 
          alt="" 
          aria-hidden="true"
          className="absolute max-w-none w-[340px] sm:w-[420px] h-[460px] object-cover object-top top-0 left-[calc(-100%-1rem)]"
        />
      </div>

      {/* Slice 3 (Right - Shifted Down) */}
      <div className="relative flex-1 h-[380px] mt-[60px] rounded-lg overflow-hidden bg-gray-100 shadow-md">
        <img 
          src={focusedGrowth1} 
          alt="" 
          aria-hidden="true"
          className="absolute max-w-none w-[340px] sm:w-[420px] h-[460px] object-cover object-top top-[-60px] left-[calc(-200%-2rem)]"
        />
      </div>

    </div>
  )
}

export default function FocusedOnGrowth() {
  const sectionRef = useRef(null)
  const slicesRef = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Text slides in from left (kyunki ab text left side par hai)
      gsap.fromTo(
        textRef.current,
        { opacity: 0, x: -40 },
        {
          opacity: 1, x: 0, duration: 0.95, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
        }
      )
      // Slices slide in from right (kyunki image right side par hai)
      gsap.fromTo(
        slicesRef.current,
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
    <section
      ref={sectionRef}
      className="w-full bg-white py-20 lg:py-28"
      aria-label="Focused On Growth That Matters"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-20">

          {/* Text — left side */}
          <div ref={textRef} className="flex-1 max-w-2xl">
            <h2 className="lg:text-[26px] text-[1.625rem] leading-tight section-title text-[#333333] mb-6">
              {FOCUSED_ON_GROWTH.title}
            </h2>
            <p className="body-text text-gray-500">
              {FOCUSED_ON_GROWTH.body}
            </p>
          </div>

          {/* Image slices — right side */}
          <div ref={slicesRef} className="flex-shrink-0 w-full lg:w-auto flex justify-center lg:justify-end">
            <ImageSlices />
          </div>

        </div>
      </div>
    </section>
  )
}