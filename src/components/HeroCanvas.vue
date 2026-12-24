<script setup>
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { theme } from '../composables/useTheme'

const canvasRef = ref(null)

const RINGS = 18
const LON = 36
const TAU = Math.PI * 2

let ctx = null
let frameId = 0
let running = false
let visible = true
let lastFrame = 0
let width = 0
let height = 0
let geometry = []
let resizeObserver = null
let intersectionObserver = null
let pointer = { x: 0, y: 0 }
let targetPointer = { x: 0, y: 0 }
let palette = {
  accent: '#e08a5a',
  ink: '#f3eee4',
  line: 'rgba(243,238,228,0.24)',
}
const reducedMotion = typeof window !== 'undefined'
  && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function buildGeometry() {
  geometry = []
  for (let i = 0; i < RINGS; i += 1) {
    const t = i / (RINGS - 1)
    const y = -1.05 + 2.1 * t
    const base = 0.16 + 0.6 * Math.pow(Math.sin(Math.PI * (0.07 + 0.86 * t)), 0.72)
    const ring = []
    for (let j = 0; j < LON; j += 1) {
      const angle = (j / LON) * TAU
      const rib = 1 + 0.055 * Math.cos(angle * 12) * Math.sin(Math.PI * t)
      const radius = base * rib
      ring.push({
        x: Math.cos(angle) * radius,
        y: y + 0.022 * Math.sin(angle * 6 + t * 7),
        z: Math.sin(angle) * radius,
      })
    }
    geometry.push(ring)
  }
}

function readPalette() {
  const styles = getComputedStyle(document.documentElement)
  palette = {
    accent: styles.getPropertyValue('--accent').trim() || '#e08a5a',
    ink: styles.getPropertyValue('--ink').trim() || '#f3eee4',
    line: styles.getPropertyValue('--line-strong').trim() || 'rgba(243,238,228,0.24)',
  }
}

function resize() {
  const canvas = canvasRef.value
  if (!canvas) return
  const rect = canvas.getBoundingClientRect()
  if (!rect.width || !rect.height) return

  const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
  width = rect.width
  height = rect.height
  canvas.width = Math.round(width * dpr)
  canvas.height = Math.round(height * dpr)
  ctx = canvas.getContext('2d')
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  draw(performance.now())
}

function rotatePoint(point, rotateY, tiltX) {
  const cosY = Math.cos(rotateY)
  const sinY = Math.sin(rotateY)
  const x1 = point.x * cosY + point.z * sinY
  const z1 = -point.x * sinY + point.z * cosY
  const cosX = Math.cos(tiltX)
  const sinX = Math.sin(tiltX)
  const y2 = point.y * cosX - z1 * sinX
  const z2 = point.y * sinX + z1 * cosX
  return { x: x1, y: y2, z: z2 }
}

function draw(now) {
  if (!ctx || !width || !height) return
  const accent = palette.accent
  const ink = palette.ink
  const radius = Math.min(width, height) * 0.36
  const cx = width / 2
  const cy = height * 0.48
  const time = reducedMotion ? 0 : now * 0.00016
  const rotateY = 0.5 + time + pointer.x * 0.42
  const tiltX = -0.26 + pointer.y * 0.18
  const breathe = reducedMotion ? 0 : Math.sin(now * 0.0011) * 0.02

  ctx.clearRect(0, 0, width, height)

  // floor rings
  ctx.save()
  ctx.translate(cx, height * 0.86)
  ctx.strokeStyle = palette.line
  ctx.globalAlpha = 0.5
  for (let i = 1; i <= 3; i += 1) {
    ctx.beginPath()
    ctx.ellipse(0, 0, radius * (0.45 + i * 0.22), radius * (0.1 + i * 0.045), 0, 0, TAU)
    ctx.lineWidth = 0.6
    ctx.stroke()
  }
  ctx.restore()

  const projected = geometry.map((ring) => ring.map((point) => {
    const scaled = {
      x: point.x * (1 + breathe),
      y: point.y,
      z: point.z * (1 + breathe),
    }
    const p = rotatePoint(scaled, rotateY, tiltX)
    const perspective = 2.15 / (2.55 - p.z)
    return {
      x: cx + p.x * radius * perspective,
      y: cy + p.y * radius * perspective,
      z: p.z,
    }
  }))

  ctx.lineCap = 'round'

  // meridians
  for (let j = 0; j < LON; j += 2) {
    for (let i = 0; i < RINGS - 1; i += 1) {
      const a = projected[i][j]
      const b = projected[i + 1][j]
      const depth = (a.z + b.z) / 2
      const front = depth > 0
      ctx.beginPath()
      ctx.moveTo(a.x, a.y)
      ctx.lineTo(b.x, b.y)
      ctx.strokeStyle = front ? accent : ink
      ctx.globalAlpha = front ? 0.46 : 0.1 + (depth + 1) * 0.04
      ctx.lineWidth = front ? 1 : 0.7
      ctx.stroke()
    }
  }

  // latitude rings
  for (let i = 0; i < RINGS; i += 1) {
    for (let j = 0; j < LON; j += 1) {
      const a = projected[i][j]
      const b = projected[i][(j + 1) % LON]
      const depth = (a.z + b.z) / 2
      const front = depth > 0.1
      ctx.beginPath()
      ctx.moveTo(a.x, a.y)
      ctx.lineTo(b.x, b.y)
      ctx.strokeStyle = front ? accent : ink
      ctx.globalAlpha = front ? 0.34 : 0.08
      ctx.lineWidth = 0.8
      ctx.stroke()
    }
  }

  // vertex highlights on the front face
  ctx.fillStyle = accent
  for (let i = 2; i < RINGS - 1; i += 3) {
    for (let j = 0; j < LON; j += 4) {
      const p = projected[i][j]
      if (p.z < 0.2) continue
      ctx.globalAlpha = 0.55 + p.z * 0.3
      ctx.beginPath()
      ctx.arc(p.x, p.y, 1.3, 0, TAU)
      ctx.fill()
    }
  }

  // orbit accent
  ctx.globalAlpha = 0.28
  ctx.strokeStyle = accent
  ctx.lineWidth = 0.7
  ctx.beginPath()
  ctx.ellipse(cx, cy, radius * 1.16, radius * 0.3, -0.18, 0, TAU)
  ctx.stroke()
  ctx.globalAlpha = 1
}

function loop(now) {
  if (!running || !visible) return
  if (now - lastFrame < (width < 700 ? 32 : 0)) {
    frameId = requestAnimationFrame(loop)
    return
  }
  lastFrame = now
  pointer.x += (targetPointer.x - pointer.x) * 0.06
  pointer.y += (targetPointer.y - pointer.y) * 0.06
  draw(now)
  frameId = requestAnimationFrame(loop)
}

function start() {
  if (reducedMotion || running) return
  running = true
  frameId = requestAnimationFrame(loop)
}

function stop() {
  running = false
  cancelAnimationFrame(frameId)
}

function handlePointer(event) {
  const rect = canvasRef.value.getBoundingClientRect()
  targetPointer = {
    x: ((event.clientX - rect.left) / rect.width - 0.5) * 2,
    y: ((event.clientY - rect.top) / rect.height - 0.5) * 2,
  }
}

function resetPointer() {
  targetPointer = { x: 0, y: 0 }
}

function handleVisibility() {
  if (document.hidden) stop()
  else if (visible) start()
}

onMounted(() => {
  buildGeometry()
  readPalette()
  resize()

  resizeObserver = new ResizeObserver(() => resize())
  resizeObserver.observe(canvasRef.value)
  intersectionObserver = new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting
    if (visible) start()
    else stop()
  }, { threshold: 0.05 })
  intersectionObserver.observe(canvasRef.value)

  canvasRef.value.addEventListener('pointermove', handlePointer, { passive: true })
  canvasRef.value.addEventListener('pointerleave', resetPointer, { passive: true })
  document.addEventListener('visibilitychange', handleVisibility)
  start()
})

onUnmounted(() => {
  stop()
  resizeObserver?.disconnect()
  intersectionObserver?.disconnect()
  document.removeEventListener('visibilitychange', handleVisibility)
  if (canvasRef.value) {
    canvasRef.value.removeEventListener('pointermove', handlePointer)
    canvasRef.value.removeEventListener('pointerleave', resetPointer)
  }
})

watch(theme, async () => {
  await nextTick()
  readPalette()
  draw(performance.now())
})
</script>

<template>
  <canvas ref="canvasRef" class="sculpt-canvas" aria-hidden="true"></canvas>
</template>
