import { ref } from 'vue'

const STORAGE_KEY = 'img2threejs-theme'
const theme = ref('dark')

function systemTheme() {
  if (typeof window === 'undefined') return 'dark'
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function applyTheme(next, persist = true) {
  theme.value = next
  if (typeof document === 'undefined') return

  document.documentElement.dataset.theme = next
  document.documentElement.style.colorScheme = next

  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', next === 'light' ? '#f2ece1' : '#12110f')

  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch (error) {
      /* storage can be unavailable in private contexts */
    }
  }
}

function initTheme() {
  if (typeof document === 'undefined') return
  const current = document.documentElement.dataset.theme
  applyTheme(current === 'light' || current === 'dark' ? current : systemTheme(), false)
}

initTheme()

if (typeof window !== 'undefined') {
  window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (event) => {
    try {
      if (localStorage.getItem(STORAGE_KEY)) return
    } catch (error) {
      return
    }
    applyTheme(event.matches ? 'light' : 'dark', false)
  })
}

export { theme }

export function useTheme() {
  const toggleTheme = () => {
    applyTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  return { theme, toggleTheme }
}
