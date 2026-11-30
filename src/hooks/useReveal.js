import { useEffect } from 'react'

// Gently reveals [data-reveal] elements as they scroll into view.
export function useReveal(key) {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.remove('is-waiting')
        observer.unobserve(entry.target)
      })
    })
    const items = document.querySelectorAll('[data-reveal]')
    items.forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add('is-waiting')
        observer.observe(el)
      }
    })
    return () => {
      observer.disconnect()
      items.forEach((el) => el.classList.remove('is-waiting'))
    }
  }, [key])
}
