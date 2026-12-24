<script setup>
defineProps({
  variant: { type: String, required: true },
})
</script>

<template>
  <svg
    class="demo-glyph"
    viewBox="0 0 320 200"
    fill="none"
    stroke="currentColor"
    stroke-width="1.6"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <g v-if="variant === 'sony'">
      <rect x="106" y="74" width="108" height="78" rx="24" />
      <path d="M110 96h100" opacity="0.6" />
      <path d="M150 74v-9h20v9" opacity="0.7" />
      <circle cx="78" cy="102" r="17" />
      <path d="M71 117l-5 33" />
      <path d="M66 132c6-4 12-4 18 0" opacity="0.6" />
      <circle cx="242" cy="102" r="17" />
      <path d="M249 117l5 33" />
      <path d="M254 132c-6-4-12-4-18 0" opacity="0.6" />
      <circle cx="160" cy="135" r="3" class="glyph-accent-fill" />
      <path d="M122 128h36" opacity="0.35" />
      <circle cx="78" cy="102" r="4" class="glyph-accent-fill" />
      <circle cx="242" cy="102" r="4" class="glyph-accent-fill" />
    </g>

    <g v-else-if="variant === 'house'">
      <path d="M160 38 250 90 160 142 70 90Z" class="glyph-accent" />
      <path d="M70 90v52l90 52v-52M250 90v52l-90 52" />
      <path d="M160 38v104" opacity="0.35" />
      <path d="M124 130v34M196 130v34" opacity="0.5" />
      <path d="M186 58v-16h18v27" class="glyph-accent" opacity="0.8" />
      <path d="M112 148v-24h24v41" />
      <path d="M188 147v-20h22v33" opacity="0.7" />
      <path d="M206 62h10" opacity="0.5" />
    </g>

    <g v-else-if="variant === 'character'">
      <path d="M132 68c0-24 12-38 28-38s28 14 28 38c0 20-11 33-28 33s-28-13-28-33Z" />
      <path d="M139 60c6-3 12-3 17 0M164 60c6-3 12-3 17 0" opacity="0.45" />
      <path d="M148 88c4 4 8 6 12 6s8-2 12-6" />
      <path d="M160 66v12l-4 4" opacity="0.55" />
      <path d="M134 72c-7-2-9 7-2 9M186 72c7-2 9 7 2 9" opacity="0.7" />
      <path d="M132 62c-12 10-14 30-7 48-5 12-7 24-6 36" />
      <path d="M188 62c12 10 14 30 7 48 5 12 7 24 6 36" class="glyph-accent" opacity="0.85" />
      <path d="M136 46c8-10 40-10 48 0" opacity="0.5" />
      <path d="M150 101v19h20v-19" />
      <path d="M70 190c8-40 34-62 64-66h52c30 4 56 26 64 66" />
      <path d="M134 124c8 9 17 13 26 13s18-4 26-13" opacity="0.6" />
      <path d="M110 168c14-10 30-15 50-15s36 5 50 15" opacity="0.35" />
      <circle cx="160" cy="66" r="2.6" class="glyph-accent-fill" />
    </g>

    <g v-else-if="variant === 'warrior'">
      <path d="M104 120c0-46 26-78 60-78s56 30 54 70l-10 38-44 18-44-18Z" />
      <path d="M164 42c-8 18-8 46 2 60 10-14 12-42 4-60" class="glyph-accent" />
      <path d="M120 114h88" opacity="0.5" />
      <path d="M132 98c10-8 18-10 28-10s18 2 28 10" opacity="0.6" />
      <path d="M136 128h18M166 128h18" />
      <path d="M126 156l-18 24M194 156l18 24" opacity="0.5" />
      <path d="M110 168c14-8 28-10 50-10s36 2 50 10" opacity="0.5" />
      <circle cx="120" cy="112" r="3" class="glyph-accent-fill" />
      <circle cx="200" cy="112" r="3" class="glyph-accent-fill" />
    </g>

    <g v-else-if="variant === 'awp'">
      <path d="M54 104h142" />
      <path d="M54 98v12M70 96v16" opacity="0.5" />
      <path d="M196 88h44l38 12-6 16-38 2-40-10Z" />
      <path d="M216 118l-8 26h24l10-24" opacity="0.7" />
      <path d="M126 104v-14h26v14M190 104v-10h22v10" opacity="0.6" />
      <rect x="134" y="72" width="64" height="18" rx="9" class="glyph-accent" />
      <path d="M198 81h14" />
      <path d="M160 90v-8M164 90v-8" opacity="0.6" />
      <path d="M238 100l6-10" opacity="0.6" />
      <circle cx="140" cy="81" r="3" class="glyph-accent-fill" />
    </g>

    <g v-else-if="variant === 'bmx'">
      <circle cx="96" cy="132" r="34" />
      <circle cx="228" cy="132" r="34" />
      <circle cx="96" cy="132" r="4" class="glyph-accent-fill" />
      <circle cx="228" cy="132" r="4" class="glyph-accent-fill" />
      <path d="M96 132l34-4 26-40 32 40 40 4" class="glyph-accent" />
      <path d="M130 128l12 24M156 88l-14 40M188 88l-10 40M198 132l-18-4" />
      <path d="M184 86h20M154 86h16" opacity="0.7" />
      <path d="M122 112l16 8" opacity="0.5" />
      <path d="M56 168h208" opacity="0.2" />
    </g>
  </svg>
</template>
