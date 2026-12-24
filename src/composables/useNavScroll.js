import { onMounted, onUnmounted } from 'vue'

export function useNavScroll(navRef) {
  let frame = 0

  const update = () => {
    frame = 0
    const nav = navRef.value
    const doc = document.documentElement
    const max = doc.scrollHeight - window.innerHeight
    const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0

    if (nav) {
      nav.classList.toggle('is-scrolled', window.scrollY > 16)
      nav.style.setProperty('--scroll-progress', progress.toFixed(4))
    }
  }

  const onScroll = () => {
    if (frame) return
    frame = requestAnimationFrame(update)
  }

  onMounted(() => {
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
  })

  onUnmounted(() => {
    cancelAnimationFrame(frame)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
  })
}
