import React, { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { IMAGINE_BUSINESS } from '../../../data/landing/constants.js'

gsap.registerPlugin(ScrollTrigger)

export default function ImagineYourBusiness() {
  const sectionRef = useRef(null)

  const words = IMAGINE_BUSINESS.body.split(' ')

  useEffect(() => {
    const ctx = gsap.context(() => {
      const chunks = gsap.utils.toArray('.imagine-word', sectionRef.current)

      gsap.to(chunks, {
        color: '#111827',
        stagger: 5,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'center center',
          end: '+=50%',
          pin: true,
          scrub: 1,
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="bg-white py-20 px-4 min-h-[80vh] flex flex-col items-center justify-center"
    >
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="section-title-ins mb-12">{IMAGINE_BUSINESS.title}</h2>
        <p
          style={{
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 300,
            fontSize: 'clamp(1.05rem, 2vw, 1.25rem)',
            lineHeight: 1.8,
            textAlign: 'justify',
          }}
        >
          {words.map((word, i) => (
            <span
              key={i}
              className="imagine-word"
              style={{ color: '#d1d5db', transition: 'color 0.1s' }}
            >
              {word}{' '}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
