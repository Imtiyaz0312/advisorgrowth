import React, { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SMARTER_WAY } from '../../../data/home/constants.js'
import smarterWay1 from '../../../assets/home/smarterWay1.jpg'

gsap.registerPlugin(ScrollTrigger)

function ImageSlices() {
  return (
    <div className="relative flex items-start gap-4 w-[340px] sm:w-[420px] h-[460px] mx-auto lg:mx-0">
      
      {/* Slice 1 (Left) */}
      <div className="relative flex-1 h-[380px] rounded-lg overflow-hidden bg-gray-100 shadow-md">
        <img 
          src={smarterWay1} 
          alt="Advisors collaborating" 
          className="absolute max-w-none w-[340px] sm:w-[420px] h-[460px] object-cover top-0 left-0"
        />
      </div>

      {/* Slice 2 (Center - Shifted Down) */}
      <div className="relative flex-1 h-[380px] mt-[60px] overflow-hidden bg-gray-100 shadow-md">
        <img 
          src={smarterWay1} 
          alt="" 
          aria-hidden="true"
          className="absolute max-w-none w-[340px] sm:w-[420px] h-[460px] object-cover top-[-60px] left-[calc(-100%-1rem)]"
        />
      </div>

      {/* Slice 3 (Right - Aligned Top) */}
      <div className="relative flex-1 h-[380px] rounded-md boder-radius-[0px 10px 10px 0px] overflow-hidden bg-gray-100 shadow-md">
        <img 
          src={smarterWay1} 
          alt="" 
          aria-hidden="true"
          className="absolute max-w-none w-[340px] sm:w-[420px] h-[460px] object-cover top-0 left-[calc(-200%-2rem)]"
        />
      </div>

    </div>
  )
}

export default function SmarterWayToGrow() {
  const sectionRef = useRef(null)
  const slicesRef = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Slices slide in from left
      gsap.fromTo(
        slicesRef.current,
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
        }
      )
      // Text slides in from right
      gsap.fromTo(
        textRef.current,
        { opacity: 0, x: 40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.95,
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
      id={SMARTER_WAY.sectionId}
      className="w-full bg-white py-20 lg:py-28"
      aria-label="A Smarter Way To Grow"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
          
          {/* Image slices wrapper */}
          <div ref={slicesRef} className="flex-shrink-0 w-full lg:w-auto">
            <ImageSlices />
          </div>

          {/* Text content */}
          <div ref={textRef} className="flex-1 max-w-2xl">
            <h2 className="section-title font-medium lg:text-[26px] text-[1.625rem] leading-tight text-[#333333] mb-6">
              {SMARTER_WAY.title}
            </h2>
            {SMARTER_WAY.paragraphs.map((p, i) => (
              <p 
                key={i} 
                className={`lg:text-[15px] sm:text-base leading-relaxed text-gray-500 font-light ${
                  i < SMARTER_WAY.paragraphs.length - 1 ? 'mb-6' : ''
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