import Lenis from 'lenis'

let lenis: Lenis | null = null

export function setLenis(instance: Lenis | null) {
  lenis = instance
}

export function getLenis() {
  return lenis
}

export function scrollToTop(immediate = true) {
  if (lenis) {
    lenis.scrollTo(0, { immediate })
  }
  window.scrollTo(0, 0)
}

/** Jumps to the element named by a URL hash. Returns false when the page has no such element. */
export function scrollToHash(hash: string): boolean {
  let id: string
  try {
    id = decodeURIComponent(hash.replace(/^#/, ''))
  } catch {
    return false
  }
  const target = id ? document.getElementById(id) : null
  if (!target) return false
  // scrollIntoView respects the element's scroll-margin, which keeps it clear of the fixed navigation.
  target.scrollIntoView({ block: 'start' })
  lenis?.resize()
  return true
}
