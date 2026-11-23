<template>
  <article
    class="rune-card card"
    :class="[`rune-card--${rune.tier}`, { 'rune-card--collected': collected }]"
  >
    <button
      type="button"
      class="chronicle-btn"
      :class="{ active: collected }"
      :aria-pressed="collected"
      :aria-label="`${t('chronicle.mark')}: ${rune.name}`"
      :title="t('chronicle.mark')"
      @click="$emit('toggle-collected', rune.id)"
    >
      {{ collected ? '✓' : '' }}
    </button>

    <button
      type="button"
      class="rune-card-trigger"
      :aria-label="`${isZH ? rune.nameTW : rune.name} — ${t('runes.inspect')}`"
      @click="$emit('select', rune)"
    >
      <div class="rune-header">
        <div class="rune-badge-group">
          <span class="rune-tablet tabular-nums">{{ String(rune.id).padStart(2, '0') }}</span>
          <div class="rune-titles">
            <h3 class="rune-name">{{ isZH ? rune.nameTW : rune.name }}</h3>
            <span v-if="isZH" class="rune-subname">{{ rune.name }}</span>
          </div>
        </div>

        <span class="rune-level tabular-nums">
          Lv {{ rune.level || '—' }}
        </span>
      </div>

      <dl class="rune-effects">
        <div class="effect-row">
          <dt class="slot-label">{{ t('runes.slot.weapon') }}</dt>
          <dd class="effect-text">{{ rune.weapon[langKey] }}</dd>
        </div>
        <div class="effect-row">
          <dt class="slot-label">{{ t('runes.slot.armor') }}</dt>
          <dd class="effect-text">{{ rune.armor[langKey] }}</dd>
        </div>
        <div v-if="rune.shield[langKey] !== rune.armor[langKey]" class="effect-row">
          <dt class="slot-label">{{ t('runes.slot.shield') }}</dt>
          <dd class="effect-text">{{ rune.shield[langKey] }}</dd>
        </div>
      </dl>

      <div class="rune-footer">
        <span v-if="rune.cubeUpgrade" class="cube-hint tabular-nums">
          {{ rune.cubeUpgrade.count }}× → <strong>{{ rune.cubeUpgrade.nextRune }}</strong>
        </span>
        <span v-else class="cube-hint cube-hint--max">MAX · #33</span>
        <span class="inspect-link">{{ t('runes.inspect') }}</span>
      </div>
    </button>
  </article>
</template>

<script setup>
import { useI18n } from '../composables/useI18n.js'

const { rune, collected = false } = defineProps({
  rune: {
    type: Object,
    required: true,
  },
  collected: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['select', 'toggle-collected'])

const { t, isZH, langKey } = useI18n()
</script>

<style scoped>
.rune-card {
  padding: 0;
  display: flex;
  position: relative;
}

.rune-card--high {
  border-color: rgba(168, 48, 52, 0.42);
  background: linear-gradient(180deg, #1b1210 0%, var(--color-bg-card) 48%);
}

.rune-card--high:hover {
  border-color: var(--color-red-bright);
}

.rune-card--collected {
  border-color: var(--color-gold-dim);
}

.chronicle-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 2;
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

.chronicle-btn:hover {
  border-color: var(--color-gold);
}

.chronicle-btn.active {
  color: #0b0907;
  background: var(--color-gold);
  border-color: var(--color-gold-bright);
}

.rune-card-trigger {
  width: 100%;
  text-align: left;
  padding: 13px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.rune-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-right: 26px;
}

.rune-badge-group {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.rune-tablet {
  width: 34px;
  height: 34px;
  border-radius: 2px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-display);
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--color-rune-bright);
  background: var(--color-bg-recessed);
  border: 1px solid var(--color-rune-border);
  box-shadow: inset 0 0 8px rgba(224, 139, 62, 0.08);
}

.rune-card--high .rune-tablet {
  color: #f0a898;
  border-color: var(--color-red-border);
  background: #1a0d0d;
  box-shadow: inset 0 0 8px rgba(185, 58, 63, 0.2);
}

.rune-titles {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.rune-name {
  font-family: var(--font-display);
  font-size: 1.02rem;
  font-weight: 700;
  color: var(--color-rune-bright);
  line-height: 1.2;
}

.rune-card--high .rune-name {
  color: #e69d73;
}

.rune-subname {
  font-size: 0.74rem;
  color: var(--color-text-muted);
  letter-spacing: 0.03em;
}

.rune-level {
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--color-text-muted);
  white-space: nowrap;
}

.rune-effects {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-top: 9px;
  border-top: 1px solid var(--color-border-subtle);
  flex: 1;
}

.effect-row {
  display: grid;
  grid-template-columns: 36px 1fr;
  align-items: baseline;
  gap: 8px;
}

.slot-label {
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--color-text-muted);
  white-space: nowrap;
}

.effect-text {
  font-size: 0.8rem;
  color: var(--color-text-secondary);
  line-height: 1.4;
}

.rune-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--color-border-subtle);
  font-size: 0.74rem;
}

.cube-hint {
  color: var(--color-text-muted);
}

.cube-hint strong {
  color: var(--color-text-secondary);
  font-weight: 600;
}

.cube-hint--max {
  color: var(--color-red-bright);
  font-weight: 700;
  letter-spacing: 0.04em;
}

.inspect-link {
  color: var(--color-gold-dim);
  font-weight: 600;
  transition: color var(--transition-fast);
}

.rune-card:hover .inspect-link {
  color: var(--color-gold-bright);
}
</style>
