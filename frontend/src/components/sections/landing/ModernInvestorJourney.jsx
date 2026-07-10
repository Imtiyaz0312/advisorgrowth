import React, { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MODERN_INVESTOR_JOURNEY } from '../../../data/landing/constants.js'
import checkcircle from '../../../assets/landing/CheckCircle.svg'

gsap.registerPlugin(ScrollTrigger)

// function CheckCircle() {
//   return (
//     <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fill-rule="evenodd" clip-rule="evenodd" d="M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12ZM16.0303 8.96967C16.3232 9.26256 16.3232 9.73744 16.0303 10.0303L11.0303 15.0303C10.7374 15.3232 10.2626 15.3232 9.96967 15.0303L7.96967 13.0303C7.67678 12.7374 7.67678 12.2626 7.96967 11.9697C8.26256 11.6768 8.73744 11.6768 9.03033 11.9697L10.5 13.4393L12.7348 11.2045L14.9697 8.96967C15.2626 8.67678 15.7374 8.67678 16.0303 8.96967Z" fill="#053EB2"></path> </g></svg>
//   )
// }

export default function ModernInvestorJourney() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.mij-card',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.mij-card',
            start: 'top 85%',
            once: true,
          },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const { title, subtitle, they, checklistItems, bottomStatement, supportingText } = MODERN_INVESTOR_JOURNEY

  // Split checklist into columns: col1 indices 0,3; col2: 1,4,6; col3: 2,5
  const col1 = [checklistItems[0], checklistItems[3]]
  const col2 = [checklistItems[1], checklistItems[4], checklistItems[6]]
  const col3 = [checklistItems[2], checklistItems[5]]

  return (
    <section ref={sectionRef} id="overview" className="bg-gray-50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div
          className="mij-card bg-white rounded-3xl shadow-2xl px-10 py-14 mx-auto"
          style={{ boxShadow: '0 8px 60px rgba(0,0,0,0.10)' }}
        >
          {/* Title */}
          <h2 className="section-title-ins text-center mb-2">{title}</h2>
          <p className="mulish text-center text-gray-500 mb-6">{subtitle}</p>

          {/* They: */}
          <p className="mulish text-center text-gray-700 mb-6" style={{ fontWeight: 400 }}>{they}</p>

          {/* Checklist 3 columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-4 mb-10 px-4">
            {/* Col 1 */}
            <div className="flex flex-col gap-4">
              {col1.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <img src={checkcircle} alt="CheckCircle" />
                  {/* <CheckCircle /> */}
                  <span className="mulish text-gray-700" style={{ fontSize: '0.9rem' }}>{item}</span>
                </div>
              ))}
            </div>
            {/* Col 2 */}
            <div className="flex flex-col gap-4">
              {col2.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  {/* <CheckCircle /> */}
                  <img src={checkcircle} alt="CheckCircle" />
                  <span className="mulish text-gray-700 " style={{ fontSize: '0.9rem' }}>{item}</span>
                </div>
              ))}
            </div>
            {/* Col 3 */}
            <div className="flex flex-col gap-4">
              {col3.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  {/* <CheckCircle /> */}
                  <img src={checkcircle} alt="CheckCircle" />
                  <span className="mulish text-gray-700 " style={{ fontSize: '0.9rem' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom statement */}
          <p className="mulish text-center mb-6" style={{ fontWeight: 600, fontSize: '1rem', color: '#000' }}>
            {bottomStatement}
          </p>

          {/* Supporting text */}
          <p className="mulish text-center text-gray-600 max-w-lg mx-auto" style={{ fontSize: '0.9rem' }}>
            {supportingText}
          </p>
        </div>
      </div>
    </section>
  )
}
