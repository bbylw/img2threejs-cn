<script setup>
defineProps({
  size: { type: Number, default: 32 },
})
</script>

<template>
  <svg
    class="logo-mark"
    :width="size"
    :height="size"
    viewBox="0 0 32 32"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M16 2.6 28.4 9.7v12.6L16 29.4 3.6 22.3V9.7L16 2.6Z" stroke="currentColor" stroke-width="1.4" opacity="0.55" />
    <path d="M16 2.6v13.8M16 16.4 28.4 9.7M16 16.4 3.6 9.7M16 16.4v13" stroke="currentColor" stroke-width="1.1" opacity="0.32" />
    <path d="M16 16.4 28.4 9.7v12.6L16 29.4V16.4Z" class="logo-face" />
    <circle cx="16" cy="16.4" r="1.6" fill="currentColor" />
  </svg>
</template>
