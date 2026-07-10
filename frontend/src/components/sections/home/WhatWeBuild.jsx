import React, { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { WHAT_WE_BUILD } from '../../../data/home/constants.js'

import whatWeBuild1 from '../../../assets/home/whatWeBuild1.png'
import whatWeBuild2 from '../../../assets/home/whatWeBuild2.png'
import whatWeBuild3 from '../../../assets/home/whatWeBuild3.png'
import whatWeBuild4 from '../../../assets/home/whatWeBuild4.png'
import whatWeBuild5 from '../../../assets/home/whatWeBuild5.png'
import whatWeBuild6 from '../../../assets/home/whatWeBuild6.png'

const IMAGES = {
  whatWeBuild1,
  whatWeBuild2,
  whatWeBuild3,
  whatWeBuild4,
  whatWeBuild5,
  whatWeBuild6,
}

const springTransition = {
  type: 'spring',
  damping: 30,
  stiffness: 220,
}

const imageTransition = {
  duration: 0.55,
  ease: [0.32, 0.72, 0, 1],
}



export default function WhatWeBuild() {
  const [activeCard, setActiveCard] = useState(null)
  const [isClosing, setIsClosing] = useState(false)

  const imageRef = useRef(null)

  const handleCardClick = (card) => {
    if (activeCard?.id === card.id) return

    setIsClosing(false)
    setActiveCard(card)

    requestAnimationFrame(() => {
      setTimeout(() => {
        imageRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      }, 200)
    })
  }

  const handleCloseClick = () => {
    setIsClosing(true)

    setTimeout(() => {
      setActiveCard(null)
      setIsClosing(false)
    }, 220)
  }

  return (
    <section
      id={WHAT_WE_BUILD.sectionId}
      className="w-full bg-white py-20 lg:py-28"
      aria-label="What We Build"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2
            className="section-title lg:text-[26px] text-[1.625rem] mb-2 font-normal "
          >
            {WHAT_WE_BUILD.title}
          </h2>

          <p
            className="text-[#666] text-[0.9375rem] font-light"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            {WHAT_WE_BUILD.subtitle}
          </p>
        </div>

        <div ref={imageRef} className="w-full scroll-mt-28">
          <AnimatePresence initial={false} mode="wait">
            {!activeCard ? (
              <motion.div
               
                key="grid"
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
              >
                {WHAT_WE_BUILD.cards.map((card) => (
                  <motion.div
                    key={card.id}
                    layoutId={`card-${card.id}`}
                    onClick={() => handleCardClick(card)}
                    className="cursor-pointer overflow-hidden rounded-lg bg-gray-50"
                    whileHover={{ scale: 1.025 }}
                    transition={springTransition}
                  >
                    <motion.img
                      layoutId={`image-${card.id}`}
                      src={IMAGES[card.image]}
                      alt={card.title}
                      className="w-full h-auto object-fill block"
                      style={{ aspectRatio: '16/9' }}
                      transition={imageTransition}
                    />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key={`expanded-${activeCard.id}`}
                layout
                className="w-full"
              >
                <motion.div
                  layoutId={`card-${activeCard.id}`}
                  className="w-full"
                  transition={imageTransition}
                >
                  <motion.img
                    layoutId={`image-${activeCard.id}`}
                    src={IMAGES[activeCard.image]}
                    alt={activeCard.title}
                    className="w-full max-h-[560px] object-fill rounded-xl shadow-[0_10px_30px_-10px_rgba(0,0,0,0.12)] block"
                    style={{
                      aspectRatio: '16/9',
                    }}
                    transition={imageTransition}
                  />
                </motion.div>

                <AnimatePresence>
                  {!isClosing && (
                    <motion.div
                      initial={{opacity: 0,y: 50,scale: 0.98,}}
                      animate={{opacity: 1,y: 0,scale: 1,transition: {delay: 0.18,duration: 0.45,ease: [0.32, 0.72, 0, 1],},}}
                      exit={{opacity: 0,y: 20,scale: 0.98,transition: {duration: 0.2,},}}
                      className="relative z-10 w-full md:w-[88%] lg:w-[84%] mx-auto -mt-6 md:-mt-16 lg:-mt-20 mb-4 md:mb-8 bg-white rounded-xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.18)] border border-gray-100"
                    >
                      <div className="relative p-5 md:p-8 lg:p-10">
                        <button
                          onClick={handleCloseClick}
                          className="absolute top-4 right-4 md:top-6 md:right-6 p-2 text-gray-400 hover:text-gray-900 transition-colors"
                          aria-label="Close details"
                        >
                          <svg
                            className="w-5 h-5 md:w-6 md:h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M6 18L18 6M6 6l12 12"
                            />
                          </svg>
                        </button>

                        <h3
                          className="section-title text-xl md:text-2xl lg:text-[2rem] mb-4 pr-10 text-[#111]"
                          
                        >
                          {activeCard.title}:
                        </h3>

                        <div
                          className="space-y-6 "
                        >
                          <p className="text-sm md:text-base leading-relaxed body-text">
                            {activeCard.description}
                          </p>

                          {activeCard.details && (
                            <p className="text-sm md:text-base leading-relaxed whitespace-pre-line">
                              {activeCard.details}
                            </p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}