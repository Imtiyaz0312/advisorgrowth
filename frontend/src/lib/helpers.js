/**
 * Smooth scroll to a section by ID, accounting for fixed navbar height
 */
export function scrollToSection(href) {
  const id = href.replace('#', '')
  const el = document.getElementById(id)
  if (!el) return
  const navbarHeight = parseInt(
    getComputedStyle(document.documentElement).getPropertyValue('--navbar-height') || '72',
    10
  )
  const top = el.getBoundingClientRect().top + window.scrollY - navbarHeight
  window.scrollTo({ top, behavior: 'smooth' })
}
