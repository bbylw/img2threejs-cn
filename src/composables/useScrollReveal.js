import { onMounted, onUnmounted } from 'vue'

export function useScrollReveal() {
  let observer = null

  onMounted(() => {
    const items = Array.from(document.querySelectorAll('.reveal'))
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('visible'))
      return
    }

    const groups = new Map()
    items.forEach((el) => {
      const parent = el.parentElement
      const index = groups.get(parent) || 0
      groups.set(parent, index + 1)
      el.style.setProperty('--reveal-delay', `${(index % 4) * 70}ms`)
    })

    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('visible')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' })

    items.forEach((el) => observer.observe(el))
  })

  onUnmounted(() => {
    observer?.disconnect()
  })
}
