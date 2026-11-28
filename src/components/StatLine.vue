<template>
  <div
    class="mod-row"
    :class="{
      'mod-row--danger': variant === 'danger',
      'mod-row--warning': variant === 'warning',
    }"
  >
    <span class="mod-bullet" aria-hidden="true">⬩</span>
    <span>
      <template v-for="(seg, idx) in segments" :key="idx">
        <span v-if="seg.isRange" class="stat-range">{{ seg.text }}</span>
        <template v-else>{{ seg.text }}</template>
      </template>
    </span>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { tokenizeStatRanges } from '../utils/formatters.js'

const { text = '', variant = 'default' } = defineProps({
  text: { type: String, default: '' },
  variant: { type: String, default: 'default' },
})

const segments = computed(() => tokenizeStatRanges(text))
</script>
