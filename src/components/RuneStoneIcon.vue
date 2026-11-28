<template>
  <svg
    :viewBox="'0 0 36 36'"
    :width="size"
    :height="size"
    class="rune-stone-svg"
    :class="[`rune-stone--${resolvedTier}`, { 'rune-stone--owned': owned }]"
    aria-hidden="true"
  >
    <!-- Asymmetric Chiseled Diablo II Rune Tablet Silhouette -->
    <polygon
      :points="stonePolygon"
      class="stone-slab"
    />
    <polygon
      :points="innerPolygon"
      class="stone-bevel"
    />
    <!-- Unique Etched Horadric Glyph for #01 El through #33 Zod -->
    <path
      :d="glyphPath"
      fill="none"
      class="stone-etch-shadow"
    />
    <path
      :d="glyphPath"
      fill="none"
      class="stone-etch"
    />
  </svg>
</template>

<script setup>
import { computed } from 'vue'

const { runeId = 1, tier = '', size = 30, owned = false } = defineProps({
  runeId: { type: Number, default: 1 },
  tier: { type: String, default: '' },
  size: { type: [Number, String], default: 30 },
  owned: { type: Boolean, default: false },
})

const resolvedTier = computed(() => {
  if (tier) return tier
  if (runeId >= 23) return 'high'
  if (runeId >= 12) return 'mid'
  return 'low'
})

// 4 authentic irregular chiseled D2 rune stone contours so adjacent runes feel hand-carved
const STONE_SHAPES = [
  {
    outer: '18,2 30,8 32,22 25,33 10,33 4,21 7,8',
    inner: '18,4.5 28,9.5 29.5,21.5 23.5,30.5 11.5,30.5 6.5,20.5 9,9.5',
  },
  {
    outer: '16,2 29,6 32,19 27,32 12,34 5,24 6,10',
    inner: '16.5,4.5 27,8 29.5,19 25,29.5 13,31.5 7.5,23 8.5,11',
  },
  {
    outer: '19,2 31,10 30,25 22,34 9,31 4,18 9,6',
    inner: '19,4.5 28.5,11.5 27.5,24 21,31.5 10.5,29 6.5,18 11,8',
  },
  {
    outer: '18,2 28,7 33,18 27,31 14,34 5,26 6,11',
    inner: '18,4.5 26,9 30.5,18 25,29 14.5,31.5 7.5,24.5 8.5,12',
  },
]

const stonePolygon = computed(() => STONE_SHAPES[(runeId - 1) % 4].outer)
const innerPolygon = computed(() => STONE_SHAPES[(runeId - 1) % 4].inner)

// 33 distinct Diablo II Rune Glyphs (#01 El -> #33 Zod)
const RUNE_GLYPHS = {
  1: 'M18 8v20 M12 14l6-6 6 5 M13 20h10', // El
  2: 'M14 9c7 4 7 14 0 18 M18 8v20 M11 18h12', // Eld
  3: 'M13 10v16 M23 10v16 M11 12l7-4 7 4 M13 18h10', // Tir
  4: 'M18 17v10 M11 9l7 8 7-8 M13 23h10', // Nef
  5: 'M14 8v20 M14 10l10 3 M14 18l9 2 M14 26l10-2', // Eth
  6: 'M18 7v22 M11 18l7-6 7 6-7 6z', // Ith
  7: 'M18 9v19 M10 13l8-4 8 4 M13 20l5-3', // Tal
  8: 'M13 9v18 M13 10l10 4.5-10 4.5 10 7.5', // Ral
  9: 'M18 11l6.5 7-6.5 7-6.5-7z M18 7v4 M18 25v4 M9 18h2.5 M24.5 18H27', // Ort
  10: 'M14 8v20 M14 12l10 5-10 5', // Thul
  11: 'M12 26L24 10 M14 12l8 2 M12 21l9 2', // Amn
  12: 'M23 10l-10 4.5 10 5.5-10 5.5 M18 7v3 M18 26v3', // Sol
  13: 'M12 10l12 16 M24 10L12 26 M18 8v20', // Shael
  14: 'M12 11v14l12-14v14z M18 7v4', // Dol
  15: 'M13 9v18 M23 9v18 M13 13l10 5 M13 19l10 5', // Hel
  16: 'M18 8v20 M22.5 19a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0z', // Io
  17: 'M14 9v17l10-4 M14 16l8-4', // Lum
  18: 'M13 9v18 M23 10l-10 8 10 8 M19 8v4', // Ko
  19: 'M14 27V10 M14 12l10-4 M14 18l9-3.5', // Fal
  20: 'M16 8l-4 7.5h9l-4.5 8.5 8-2', // Lem
  21: 'M18 17v10 M11 10c0 5 3.5 7 7 7s7-2 7-7 M18 9v8', // Pul
  22: 'M12 26V13l6-4.5 6 4.5v13 M18 15v9', // Um
  23: 'M11 26V11l7 7 7-7v15 M18 18v8', // Mal
  24: 'M18 7v22 M12 12h12 M14 24h8 M13 18l5-4 5 4', // Ist
  25: 'M23 10H14l-2 8 11 2-3 7 M18 7v4', // Gul
  26: 'M11 10l7 17 7-17 M14.5 10l3.5 8 3.5-8', // Vex
  27: 'M11 25h4.5c-3.5-3.5-3.5-13.5 2.5-13.5s6 10 2.5 13.5H25', // Ohm
  28: 'M12 10v12l12-5v10 M12 15l12-5', // Lo
  29: 'M12 12c4-3 8-3 12 0L12 23c4 3 8 3 12 0 M18 8v20', // Sur
  30: 'M18 7v22 M18 9l5.5 4.5-5.5 4.5-5.5-4.5z M18 18l5.5 4.5-5.5 4.5-5.5-4.5z', // Ber
  31: 'M18 7v22 M11 13l7-4 7 4 M11 23l7 4 7-4 M12 18h12', // Jah
  32: 'M18 7v22 M11 11.5l7 6.5 7-6.5 M11 24.5l7-6.5 7 6.5', // Cham
  33: 'M12 10h12L12 26h12 M12 18h12 M18 7v3 M18 26v3', // Zod
}

const glyphPath = computed(() => RUNE_GLYPHS[runeId] || RUNE_GLYPHS[1])
</script>

<style scoped>
.rune-stone-svg {
  flex-shrink: 0;
  overflow: visible;
}

.stone-slab {
  fill: #1f1914;
  stroke: #564531;
  stroke-width: 1.4;
  transition: fill 140ms ease, stroke 140ms ease;
}

.stone-bevel {
  fill: #14100c;
  stroke: rgba(235, 205, 150, 0.08);
  stroke-width: 0.8;
}

.stone-etch-shadow {
  stroke: rgba(0, 0, 0, 0.85);
  stroke-width: 3.1;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.stone-etch {
  stroke: #d7b785;
  stroke-width: 1.85;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* Mid Runes (#12 Sol – #22 Um): Warm Horadric Amber */
.rune-stone--mid .stone-slab {
  stroke: #7a582b;
}

.rune-stone--mid .stone-etch {
  stroke: #f29d38;
}

/* High Runes (#23 Mal – #33 Zod): Hellforge Fiery Gold-Crimson */
.rune-stone--high .stone-slab {
  fill: #261611;
  stroke: #a64b2a;
}

.rune-stone--high .stone-etch {
  stroke: #ffb347;
  filter: drop-shadow(0 0 3px rgba(255, 120, 40, 0.65));
}

/* Owned in Stash State */
.rune-stone--owned .stone-slab {
  stroke: #c7b377;
}
</style>
