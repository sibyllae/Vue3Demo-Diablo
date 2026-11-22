<template>
  <article class="runeword-card card" :class="{ 'runeword-card--collected': collected }">
    <div class="runeword-header">
      <div class="runeword-titles">
        <div class="title-row">
          <h3 class="runeword-name">{{ isZH ? runeword.nameTW : runeword.name }}</h3>
          <span
            v-if="runeword.patch"
            class="patch-badge tabular-nums"
            :class="{
              'patch-badge--rotw': runeword.patch === 'RotW',
              'patch-badge--34': runeword.patch === '3.4',
            }"
          >
            {{ runeword.patch }}
          </span>
        </div>
        <p v-if="isZH" class="runeword-subname">{{ runeword.name }}</p>
      </div>

      <div class="meta-badges tabular-nums">
        <span class="socket-badge">{{ t('runewords.sockets', { count: runeword.sockets }) }}</span>
        <span class="level-badge">Lv {{ runeword.level }}</span>
        <button
          type="button"
          class="chronicle-rw-btn"
          :class="{ active: collected }"
          :aria-pressed="collected"
          :aria-label="`${t('chronicle.mark')}: ${runeword.name}`"
          :title="t('chronicle.mark')"
          @click="$emit('toggle-collected', runeword.id)"
        >
          {{ collected ? '✓' : '+' }}
        </button>
      </div>
    </div>

    <!-- Clickable Rune Sequence -->
    <div class="rune-sequence">
      <button
        v-for="(runeName, idx) in runeword.runes"
        :key="`${runeword.id}-${runeName}-${idx}`"
        type="button"
        class="rune-chip"
        @click="$emit('inspect-rune', runeName)"
      >
        {{ runeName }}
      </button>
    </div>

    <!-- Item Bases -->
    <div class="item-types">
      <span
        v-for="typeLabel in runeword.itemTypes[langKey]"
        :key="typeLabel"
        class="item-type-tag"
      >
        {{ typeLabel }}
      </span>
    </div>

    <!-- Properties Disclosure -->
    <button
      type="button"
      class="properties-toggle"
      :class="{ expanded: isExpanded }"
      :aria-expanded="isExpanded"
      :aria-controls="panelId"
      @click="localExpanded = !localExpanded"
    >
      <span>{{ isExpanded ? t('runewords.hideDetails') : t('runewords.details') }}</span>
      <svg
        class="toggle-icon"
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        aria-hidden="true"
      >
        <path d="M6 9l6 6 6-6" />
      </svg>
    </button>

    <div v-show="isExpanded" :id="panelId" class="properties-panel">
      <ul class="properties-list">
        <li
          v-for="prop in runeword.properties[langKey]"
          :key="prop"
          class="property-item"
        >
          <span class="property-bullet" aria-hidden="true">✦</span>
          <span>{{ prop }}</span>
        </li>
      </ul>
    </div>
  </article>
</template>

<script setup>
import { ref, computed, watch, useId } from 'vue'
import { useI18n } from '../composables/useI18n.js'

const { runeword, forceExpanded = false, collected = false } = defineProps({
  runeword: {
    type: Object,
    required: true,
  },
  forceExpanded: {
    type: Boolean,
    default: false,
  },
  collected: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['inspect-rune', 'toggle-collected'])

const { t, isZH, langKey } = useI18n()
const panelId = useId()
const localExpanded = ref(forceExpanded)

watch(
  () => forceExpanded,
  (val) => {
    localExpanded.value = val
  },
)

const isExpanded = computed(() => localExpanded.value)
</script>

<style scoped>
.runeword-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.runeword-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--space-sm);
}

.runeword-titles {
  min-width: 0;
}

.title-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.runeword-name {
  font-family: var(--font-display);
  font-size: 1.18rem;
  font-weight: 700;
  color: var(--color-gold-bright);
  line-height: 1.25;
}

.runeword-subname {
  font-size: 0.82rem;
  color: var(--color-text-muted);
  margin-top: 2px;
}

.patch-badge {
  font-size: 0.68rem;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: var(--radius-pill);
  color: #a9e3ff;
  background: rgba(56, 152, 226, 0.16);
  border: 1px solid rgba(56, 152, 226, 0.35);
}

.patch-badge--rotw {
  color: #e4b8ff;
  background: rgba(168, 85, 247, 0.18);
  border-color: rgba(192, 132, 252, 0.45);
}

.patch-badge--34 {
  color: #a7f3d0;
  background: rgba(16, 185, 129, 0.16);
  border-color: rgba(52, 211, 153, 0.4);
}

.runeword-card--collected {
  box-shadow: var(--specular-top), 0 0 0 1px rgba(212, 175, 55, 0.35), var(--shadow-sm);
}

.chronicle-rw-btn {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--color-text-muted);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--color-border-subtle);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-fast);
}

.chronicle-rw-btn:hover {
  color: var(--color-gold-bright);
  border-color: var(--color-border-hover);
}

.chronicle-rw-btn.active {
  color: #0b0907;
  background: var(--color-gold-bright);
  border-color: transparent;
}

.meta-badges {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.socket-badge {
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--color-text-primary);
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid var(--color-border-subtle);
  padding: 3px 9px;
  border-radius: var(--radius-sm);
}

.level-badge {
  font-size: 0.76rem;
  font-weight: 700;
  color: #ff9ba8;
  background: rgba(180, 28, 48, 0.16);
  border: 1px solid rgba(196, 30, 58, 0.3);
  padding: 3px 9px;
  border-radius: var(--radius-sm);
}

.rune-sequence {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.rune-chip {
  font-family: var(--font-display);
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--color-gold-bright);
  background: rgba(212, 175, 55, 0.1);
  border: 1px solid var(--color-border);
  padding: 4px 10px;
  border-radius: var(--radius-sm);
  transition: all var(--transition-fast);
}

.rune-chip:hover {
  background: rgba(212, 175, 55, 0.22);
  border-color: var(--color-gold-bright);
  transform: translateY(-1px);
}

.item-types {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.item-type-tag {
  font-size: 0.74rem;
  color: var(--color-text-secondary);
  background: rgba(255, 255, 255, 0.04);
  padding: 2px 9px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-border-subtle);
}

.properties-toggle {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding-top: 10px;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--color-text-secondary);
  border-top: 1px solid var(--color-border-subtle);
  transition: color var(--transition-fast);
}

.properties-toggle:hover {
  color: var(--color-gold-bright);
}

.toggle-icon {
  transition: transform var(--transition-fast);
}

.properties-toggle.expanded .toggle-icon {
  transform: rotate(180deg);
}

.properties-panel {
  padding-top: 4px;
}

.properties-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.property-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 0.82rem;
  color: var(--color-text-secondary);
  line-height: 1.5;
}

.property-bullet {
  color: var(--color-gold);
  font-size: 0.68rem;
  margin-top: 3px;
  flex-shrink: 0;
}
</style>
