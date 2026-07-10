import React, { useEffect, useRef, useCallback } from 'react'

/**
 * LightboxModal
 *
 * Desktop: semi-transparent modal overlapping the card image, image stays visible behind.
 * Mobile:  full-screen modal, image on top, scrollable content below.
 *
 * Props:
 *   isOpen      boolean
 *   onClose     fn
 *   title       string
 *   description string
 *   image       import (src string)
 *   imageAlt    string
 *   cardRef     ref to the card DOM node (desktop positioning)
 */
export default function LightboxModal({ isOpen, onClose, title, description, image, imageAlt, cardRef }) {
  const modalRef = useRef(null)
  const closeRef = useRef(null)

  // ESC key
  useEffect(() => {
    if (!isOpen) return
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [isOpen, onClose])

  // Body scroll lock
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  // Focus trap
  useEffect(() => {
    if (isOpen && closeRef.current) {
      closeRef.current.focus()
    }
  }, [isOpen])

  const handleBackdrop = useCallback((e) => {
    if (e.target === e.currentTarget) onClose()
  }, [onClose])

  if (!isOpen) return null

  return (
    <>
      {/* ── MOBILE modal (full-screen) ── */}
      <div
        className="fixed inset-0 z-[200] flex flex-col bg-white md:hidden"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={handleBackdrop}
      >
        {/* Image top */}
        <div className="relative flex-shrink-0 h-[45vh]">
          <img
            src={image}
            alt={imageAlt || title}
            className="w-full h-full object-cover"
          />
          <button
            ref={closeRef}
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors"
            aria-label="Close modal"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          <h3
            style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.5rem', fontWeight: 400, marginBottom: '1rem', color: '#000' }}
          >
            {title}
          </h3>
          <p className="body-text text-gray-700 leading-relaxed">{description}</p>
        </div>
      </div>

      {/* ── DESKTOP modal (overlay over card) ── */}
      <div
        className="hidden md:block fixed inset-0 z-[200]"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={handleBackdrop}
      >
        {/* Semi-transparent backdrop */}
        <div className="absolute inset-0 bg-black/20" />

        {/* Positioned modal panel */}
        <DesktopModal
          ref={modalRef}
          cardRef={cardRef}
          title={title}
          description={description}
          onClose={onClose}
          closeRef={closeRef}
        />
      </div>
    </>
  )
}

// ── Desktop modal panel — positioned to overlap its card ──────────────────────
const DesktopModal = React.forwardRef(function DesktopModal(
  { cardRef, title, description, onClose, closeRef },
  ref
) {
  const [style, setStyle] = React.useState({})

  useEffect(() => {
    if (!cardRef?.current) return
    const rect = cardRef.current.getBoundingClientRect()
    // Modal sits at bottom portion of card, slightly inset
    setStyle({
      position: 'fixed',
      top: rect.top + rect.height * 0.38,
      left: rect.left + 16,
      width: Math.min(rect.width - 32, 660),
      maxHeight: rect.height * 0.65,
    })
  }, [cardRef])

  return (
    <div
      ref={ref}
      style={style}
      className="bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col"
    >
      <div className="flex items-start justify-between px-7 pt-6 pb-1">
        <h3
          style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.35rem', fontWeight: 400, color: '#000' }}
        >
          {title}
        </h3>
        <button
          ref={closeRef}
          onClick={onClose}
          className="flex-shrink-0 ml-4 mt-0.5 w-7 h-7 rounded-full flex items-center justify-center text-gray-500 hover:text-black hover:bg-gray-100 transition-colors"
          aria-label="Close modal"
        >
          <CloseIcon size={14} />
        </button>
      </div>
      <div className="overflow-y-auto px-7 pb-6 pt-3">
        <p className="body-text text-gray-700 leading-relaxed" style={{ fontSize: '0.875rem' }}>
          {description}
        </p>
      </div>
    </div>
  )
})

function CloseIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2 2L14 14M14 2L2 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}
