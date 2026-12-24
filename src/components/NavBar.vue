<script setup>
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import LogoMark from './LogoMark.vue'
import { useNavScroll } from '../composables/useNavScroll'
import { useTheme } from '../composables/useTheme'

const links = [
  { href: '#features', label: '能力' },
  { href: '#pipeline', label: '流程' },
  { href: '#gates', label: '质量' },
  { href: '#demos', label: '演示' },
  { href: '#roadmap', label: '路线图' },
  { href: '#quickstart', label: '开始' },
]

const navRef = ref(null)
const sheetRef = ref(null)
const toggleRef = ref(null)
const open = ref(false)
const announcement = ref('')
const { theme, toggleTheme } = useTheme()

function cycleTheme() {
  toggleTheme()
  announcement.value = theme.value === 'dark' ? '已切换到深色主题' : '已切换到浅色主题'
}

useNavScroll(navRef)

watch(open, async (isOpen) => {
  document.body.classList.toggle('menu-open', isOpen)
  const main = document.querySelector('main')
  const footer = document.querySelector('footer.footer')

  if (isOpen) {
    main?.setAttribute('inert', '')
    footer?.setAttribute('inert', '')
    await nextTick()
    setTimeout(() => sheetRef.value?.querySelector('a')?.focus(), 120)
  } else {
    main?.removeAttribute('inert')
    footer?.removeAttribute('inert')
    toggleRef.value?.focus()
  }
})

function closeMenu() {
  open.value = false
}

function onKeydown(event) {
  if (event.key === 'Escape' && open.value) closeMenu()
}

function onResize() {
  if (window.innerWidth > 900 && open.value) closeMenu()
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('resize', onResize)
})
onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('resize', onResize)
  document.body.classList.remove('menu-open')
  document.querySelector('main')?.removeAttribute('inert')
  document.querySelector('footer.footer')?.removeAttribute('inert')
})
</script>

<template>
  <header ref="navRef" class="site-nav" :class="{ 'menu-open': open }">
    <div class="nav-shell">
      <a class="brand" href="#top" aria-label="img2threejs 首页">
        <LogoMark class="brand-mark" :size="30" />
        <span class="brand-word">img2<em>threejs</em></span>
      </a>

      <nav class="nav-links" aria-label="页内导航">
        <a v-for="link in links" :key="link.href" :href="link.href">{{ link.label }}</a>
      </nav>

      <div class="nav-actions">
        <button
          class="icon-btn"
          type="button"
          :aria-label="theme === 'dark' ? '切换到浅色主题' : '切换到深色主题'"
          :title="theme === 'dark' ? '切换到浅色主题' : '切换到深色主题'"
          @click="cycleTheme"
        >
          <svg v-if="theme === 'dark'" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="4.2" stroke="currentColor" stroke-width="1.5" />
            <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          </svg>
          <svg v-else viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M20 14.4A8.4 8.4 0 0 1 9.6 4a8.5 8.5 0 1 0 10.4 10.4Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
          </svg>
        </button>

        <a class="nav-github" href="https://github.com/img2threejs/img2threejs" target="_blank" rel="noopener">
          GitHub
        </a>

        <button
          ref="toggleRef"
          class="nav-toggle"
          type="button"
          aria-controls="nav-menu"
          :aria-expanded="open"
          :aria-label="open ? '关闭菜单' : '打开菜单'"
          @click="open = !open"
        >
          <span></span>
          <span></span>
        </button>
        <span class="sr-only" aria-live="polite">
          {{ announcement }}
        </span>
      </div>
    </div>

    <div
      id="nav-menu"
      ref="sheetRef"
      class="nav-sheet"
      :class="{ 'is-open': open }"
      :inert="!open"
      role="dialog"
      aria-modal="true"
      aria-label="站点导航"
    >
      <nav class="nav-sheet-links" aria-label="移动端导航">
        <a v-for="(link, index) in links" :key="link.href" :href="link.href" @click="closeMenu">
          <span class="nav-sheet-index">0{{ index + 1 }}</span>
          {{ link.label }}
        </a>
      </nav>
      <div class="nav-sheet-foot">
        <a href="https://github.com/img2threejs/img2threejs" target="_blank" rel="noopener">GitHub</a>
        <span>v2.5.0 / PROCEDURAL</span>
      </div>
    </div>

    <span class="nav-progress" aria-hidden="true"></span>
  </header>
</template>
