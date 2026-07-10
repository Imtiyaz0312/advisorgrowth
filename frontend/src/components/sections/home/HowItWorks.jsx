import React, { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HOW_IT_WORKS } from '../../../data/home/constants.js'

import growth1 from '../../../assets/home/growth1.svg'
import growth2 from '../../../assets/home/growth2.svg'
import growth3 from '../../../assets/home/growth3.svg'
import growth4 from '../../../assets/home/growth4.svg'

gsap.registerPlugin(ScrollTrigger)

// Icon Component
function StepIcon({ icon }) {
  let src = growth1

  if (icon === 'build') src = growth2
  if (icon === 'launch') src = growth3
  if (icon === 'scale') src = growth4

  return (
    <img
      src={src}
      alt={icon}
      className="w-6 h-6 object-contain"
    />
  )
}

// Exact card placement
const CARD_CONFIGS = [
  {
    top: 0,
    left: 0,
    rotate: '-10deg',
    zIndex: 4,
  },
  {
    top: 82,
    left: 12,
    rotate: '-3deg',
    zIndex: 3,
  },
  {
    top: 164,
    left: 12,
    rotate: '3deg',
    zIndex: 2,
  },
  {
    top: 246,
    left: 0,
    rotate: '10deg',
    zIndex: 1,
  },
]

export default function HowItWorks() {
  const sectionRef = useRef(null)
  const textRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        {
          opacity: 0,
          x: -40,
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      )

      cardsRef.current.forEach((card, i) => {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 60,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            delay: i * 0.12,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              once: true,
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id={HOW_IT_WORKS.sectionId}
      className="bg-white py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-20">

          {/* Left */}
          <div
            ref={textRef}
            className="max-w-xl"
          >
            <h2 className="section-title mb-6">
              {HOW_IT_WORKS.title}
            </h2>

            <p className="body-text text-gray-600">
              {HOW_IT_WORKS.body}
            </p>
          </div>

          {/* Right */}
          <div className="relative w-[300px] md:w-[390px] h-[340px] -ml-8">

            {/* Curved Background */}
            {/* <div className="absolute left-0 top-0 h-full w-[95px] overflow-hidden">
              <div className="absolute -left-[190px] -top-[60px] w-[360px] h-[460px] rounded-full border-r border-gray-200"></div>
            </div> */}

            {HOW_IT_WORKS.steps.map((step, index) => (
              <div
                key={step.label}
                ref={(el) => (cardsRef.current[index] = el)}
                style={{
                  position: 'absolute',
                  top: CARD_CONFIGS[index].top,
                  left: CARD_CONFIGS[index].left,
                  transform: `rotate(${CARD_CONFIGS[index].rotate})`,
                  transformOrigin: 'left center',
                  zIndex: CARD_CONFIGS[index].zIndex,
                }}
              >
                <div
                  className="w-[320px] h-[70px] bg-white rounded-[2px] flex items-center justify-center gap-4 shadow-[0_10px_25px_rgba(0,0,0,0.08),0_2px_8px_rgba(0,0,0,0.05)]"
                >
                  <StepIcon icon={step.icon} />

                  <span className="font-['Poppins'] text-[18px] text-[#1F1F1F] font-normal">
                    {step.label}
                  </span>
                </div>
              </div>
            ))}

          </div>

        </div>
      </div>
    </section>
  )
}