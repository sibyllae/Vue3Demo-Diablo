<template>
  <article class="runeword-card card" :class="{ 'runeword-card--collected': collected }">
    <div class="runeword-header">
      <div class="runeword-titles">
        <div class="title-row">
          <h3 class="runeword-name">{{ isZH ? runeword.nameTW : runeword.name }}</h3>
          <span
            v-if="runeword.patch"
            class="patch-badge tabular-nums"
            :class="`patch-badge--${runeword.patch.toLowerCase().replace('.', '')}`"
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
          {{ collected ? '✓' : '' }}
        </button>
      </div>
    </div>

    <!-- Clickable Rune Sequence (Authentic D2R Rune Orange) -->
    <div class="rune-sequence">
      <template v-for="(runeName, idx) in runeword.runes" :key="`${runeword.id}-${runeName}-${idx}`">
        <button
          type="button"
          class="rune-chip"
          @click="$emit('inspect-rune', runeName)"
        >
          {{ runeName }}
        </button>
        <span v-if="idx < runeword.runes.length - 1" class="rune-sep" aria-hidden="true">+</span>
      </template>
    </div>

    <!-- Item Bases -->
    <p class="item-types">
      {{ runeword.itemTypes[langKey].join(' · ') }}
    </p>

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
        width="14"
        height="14"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        aria-hidden="true"
      >
        <path d="M6 9l6 6 6-6" />
      </svg>
    </button>

    <!-- Authentic D2R Item Tooltip Stat Box (Magic Blue) -->
    <div v-show="isExpanded" :id="panelId" class="properties-panel">
      <ul class="properties-list">
        <li
          v-for="prop in runeword.properties[langKey]"
          :key="prop"
          class="property-item"
        >
          {{ prop }}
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
  gap: 10px;
}

.runeword-card--collected {
  border-color: var(--color-gold-dim);
}

.runeword-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
}

.runeword-titles {
  min-width: 0;
}

.title-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
}

.runeword-name {
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--color-gold-bright);
  line-height: 1.25;
}

.runeword-subname {
  font-size: 0.76rem;
  color: var(--color-text-muted);
  letter-spacing: 0.03em;
  margin-top: 1px;
}

/* Restrained earthy patch badges (no neon pastels) */
.patch-badge {
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  padding: 1px 6px;
  border-radius: 2px;
  color: var(--color-text-secondary);
  background: var(--color-bg-recessed);
  border: 1px solid var(--color-border);
}

.patch-badge--rotw {
  color: #e4a57c;
  border-color: rgba(185, 86, 52, 0.45);
  background: rgba(140, 48, 28, 0.16);
}

.patch-badge--34 {
  color: var(--color-gold-bright);
  border-color: var(--color-gold-dim);
  background: rgba(184, 155, 98, 0.1);
}

.meta-badges {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.socket-badge {
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--color-text-primary);
  background: var(--color-bg-recessed);
  border: 1px solid var(--color-border);
  padding: 2px 7px;
  border-radius: 2px;
}

.level-badge {
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--color-text-secondary);
  padding: 2px 5px;
}

.chronicle-rw-btn {
  width: 20px;
  height: 20px;
  border-radius: 2px;
  font-size: 0.72rem;
  font-weight: 700;
  color: transparent;
  background: var(--color-bg-recessed);
  border: 1px solid var(--color-border);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: border-color var(--transition-fast), background-color var(--transition-fast);
}

.chronicle-rw-btn:hover {
  border-color: var(--color-gold);
}

.chronicle-rw-btn.active {
  color: #0b0907;
  background: var(--color-gold);
  border-color: var(--color-gold-bright);
}

/* Rune Sequence */
.rune-sequence {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
}

.rune-chip {
  font-family: var(--font-display);
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--color-rune-bright);
  background: var(--color-rune-bg);
  border: 1px solid var(--color-rune-border);
  padding: 2px 8px;
  border-radius: 2px;
  transition: background-color var(--transition-fast), border-color var(--transition-fast);
}

.rune-chip:hover {
  background: rgba(224, 139, 62, 0.2);
  border-color: var(--color-rune-bright);
}

.rune-sep {
  font-size: 0.72rem;
  color: var(--color-text-muted);
  user-select: none;
}

.item-types {
  font-size: 0.78rem;
  color: var(--color-text-secondary);
  line-height: 1.4;
}

.properties-toggle {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding-top: 9px;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--color-text-muted);
  border-top: 1px solid var(--color-border-subtle);
  transition: color var(--transition-fast);
}

.properties-toggle:hover,
.properties-toggle.expanded {
  color: var(--color-gold-bright);
}

.toggle-icon {
  transition: transform var(--transition-fast);
}

.properties-toggle.expanded .toggle-icon {
  transform: rotate(180deg);
}

/* Authentic D2R In-Game Tooltip Panel */
.properties-panel {
  padding: 11px 13px;
  background: var(--color-bg-recessed);
  border: 1px solid var(--color-border-subtle);
  border-radius: 2px;
}

.properties-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.property-item {
  font-size: 0.82rem;
  color: var(--color-magic);
  line-height: 1.48;
}
</style>
