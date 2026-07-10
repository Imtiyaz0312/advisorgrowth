import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Fade up from below
 * @param {Element|string} target
 * @param {Object} vars
 */
export function fadeUp(target, vars = {}) {
  return gsap.fromTo(
    target,
    { opacity: 0, y: 40 },
    {
      opacity: 1,
      y: 0,
      duration: 0.85,
      ease: 'power3.out',
      ...vars,
    }
  )
}

/**
 * Fade in from the left
 */
export function fadeLeft(target, vars = {}) {
  return gsap.fromTo(
    target,
    { opacity: 0, x: -50 },
    {
      opacity: 1,
      x: 0,
      duration: 0.85,
      ease: 'power3.out',
      ...vars,
    }
  )
}

/**
 * Fade in from the right
 */
export function fadeRight(target, vars = {}) {
  return gsap.fromTo(
    target,
    { opacity: 0, x: 50 },
    {
      opacity: 1,
      x: 0,
      duration: 0.85,
      ease: 'power3.out',
      ...vars,
    }
  )
}

/**
 * Stagger children fade up
 */
export function staggerItems(parent, childSelector, vars = {}) {
  return gsap.fromTo(
    `${parent} ${childSelector}`,
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: 'power3.out',
      stagger: 0.12,
      ...vars,
    }
  )
}

/**
 * Create a scroll-triggered fade-up on a ref'd element
 */
export function scrollFadeUp(element, vars = {}) {
  return gsap.fromTo(
    element,
    { opacity: 0, y: 50 },
    {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 85%',
        once: true,
      },
      ...vars,
    }
  )
}

export { gsap, ScrollTrigger }
