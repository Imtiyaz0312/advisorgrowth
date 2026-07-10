import React, { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { WHAT_ADVISORS_DO } from '../../../data/landing/constants.js'
import { ChevronDown, ChevronRight } from 'lucide-react'
import useIsMobile from '../../../hooks/useIsMobile.js'

gsap.registerPlugin(ScrollTrigger)

export default function WhatAdvisorsDo() {
  const sectionRef = useRef(null)
  const isMobile = useIsMobile(640)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray('.advisors-row')
      rows.forEach((row) => {
        gsap.fromTo(
          row,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 85%',
              once: true,
            },
          }
        )
      })
      gsap.fromTo(
        '.advisors-title',
        { opacity: 0, y: 24 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: '.advisors-title', start: 'top 85%', once: true },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="bg-white py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="advisors-title section-title-ins text-center mb-12">
          {WHAT_ADVISORS_DO.title}
        </h2>

        <div className="advisors-grid flex flex-col gap-5">
          {WHAT_ADVISORS_DO.rows.map((row, i) => (
            <div
              key={i}
              className="advisors-row flex flex-col sm:flex-row items-stretch gap-0 transition-transform duration-300 hover:-translate-y-1"
            >
              {/* Left card */}
              <div
                className="flex-1 flex items-center px-7 py-7 bg-white rounded-[16px] w-full max-sm:justify-center max-sm:rounded-b-none sm:rounded-r-none"
                style={{
                  border: '1px solid #e5e7eb',
                  boxShadow: '0 1px 12px rgba(0,0,0,0.04)',
                }}
              >
                <p style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 300, fontSize: '0.95rem', color: '#111', lineHeight: 1.5 }}>
                  {row.left}
                </p>
              </div>

              {/* Center arrow circle */}
              <div className="flex items-center justify-center z-10 flex-shrink-0 max-sm:-mt-[16px] max-sm:-mb-[16px] sm:-ml-2 sm:-mr-2">
                {isMobile ? <div
                  className="relative w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: '#165D7D' }}
                >
                  <ChevronDown size={22} strokeWidth={2.5} className='text-white absolute -translate-y-1'/>
                  <ChevronDown size={22} strokeWidth={2.5} className='text-white absolute translate-y-1'/>
                </div> :
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: '#165D7D' }}
                >
                  <ChevronRight size={22} strokeWidth={2.5} className='text-white -mr-4'/>
                  <ChevronRight size={22} strokeWidth={2.5} className='text-white'/>
                </div>}
              </div>

              {/* Right card */}
              <div
                className="flex-1 flex items-center px-7 py-7 bg-white max-sm:justify-center w-full rounded-[16px] max-sm:rounded-t-none sm:rounded-l-none"
                style={{
                  border: '1px solid #e5e7eb',
                  boxShadow: '0 1px 12px rgba(0,0,0,0.04)',
                }}
              >
                <p style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 300, fontSize: '0.95rem', color: '#111', lineHeight: 1.5 }}>
                  {row.right}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
