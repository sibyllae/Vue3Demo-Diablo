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
      {{ collected ? '✓' : '+' }}
    </button>

    <button
      type="button"
      class="rune-card-trigger"
      :aria-label="`${isZH ? rune.nameTW : rune.name} — ${t('runes.inspect')}`"
      @click="$emit('select', rune)"
    >
      <div class="rune-header">
        <div class="rune-badge-group">
          <span class="rune-symbol tabular-nums">#{{ rune.id }}</span>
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
          <dt class="slot-tag slot-tag--weapon">{{ t('runes.slot.weapon') }}</dt>
          <dd class="effect-text">{{ rune.weapon[langKey] }}</dd>
        </div>
        <div class="effect-row">
          <dt class="slot-tag slot-tag--armor">{{ t('runes.slot.armor') }}</dt>
          <dd class="effect-text">{{ rune.armor[langKey] }}</dd>
        </div>
        <div v-if="rune.shield[langKey] !== rune.armor[langKey]" class="effect-row">
          <dt class="slot-tag slot-tag--shield">{{ t('runes.slot.shield') }}</dt>
          <dd class="effect-text">{{ rune.shield[langKey] }}</dd>
        </div>
      </dl>

      <div class="rune-footer">
        <span v-if="rune.cubeUpgrade" class="cube-hint">
          {{ rune.cubeUpgrade.count }}× → {{ rune.cubeUpgrade.nextRune }}
        </span>
        <span v-else class="cube-hint cube-hint--max">MAX</span>
        <span class="inspect-link">{{ t('runes.inspect') }} →</span>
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

.rune-card--collected {
  box-shadow: var(--specular-top), 0 0 0 1px rgba(212, 175, 55, 0.35), var(--shadow-sm);
}

.chronicle-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 2;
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

.chronicle-btn:hover {
  color: var(--color-gold-bright);
  border-color: var(--color-border-hover);
}

.chronicle-btn.active {
  color: #0b0907;
  background: var(--color-gold-bright);
  border-color: transparent;
}

.rune-card-trigger {
  width: 100%;
  text-align: left;
  padding: var(--space-md);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.rune-card--high {
  border-color: rgba(196, 30, 58, 0.34);
  background: linear-gradient(160deg, rgba(80, 12, 22, 0.22), var(--color-bg-card));
}

.rune-card--mid {
  border-color: rgba(212, 175, 55, 0.24);
}

.rune-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
  padding-right: 28px;
}

.rune-badge-group {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.rune-symbol {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-display);
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--color-gold-bright);
  background: rgba(212, 175, 55, 0.12);
  border: 1px solid var(--color-border-hover);
  transition: transform var(--transition-fast);
}

.rune-card--high .rune-symbol {
  color: #ffd5dc;
  background: linear-gradient(135deg, rgba(160, 26, 44, 0.45), rgba(80, 10, 20, 0.7));
  border-color: rgba(220, 60, 82, 0.55);
}

.rune-card:hover .rune-symbol {
  transform: scale(1.06);
}

.rune-titles {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.rune-name {
  font-family: var(--font-display);
  font-size: 1.08rem;
  font-weight: 700;
  color: var(--color-gold-bright);
  line-height: 1.2;
}

.rune-card--high .rune-name {
  color: #ff8e9e;
}

.rune-subname {
  font-size: 0.78rem;
  color: var(--color-text-muted);
}

.rune-level {
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--color-text-secondary);
  padding: 3px 9px;
  border-radius: var(--radius-pill);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--color-border-subtle);
  white-space: nowrap;
}

.rune-effects {
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding-top: 10px;
  border-top: 1px solid var(--color-border-subtle);
  flex: 1;
}

.effect-row {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: start;
  gap: 8px;
}

.slot-tag {
  font-size: 0.68rem;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 4px;
  line-height: 1.3;
  white-space: nowrap;
  margin-top: 1px;
}

.slot-tag--weapon {
  color: #f3c48d;
  background: rgba(212, 130, 55, 0.14);
}

.slot-tag--armor {
  color: #9ec8f6;
  background: rgba(80, 145, 220, 0.14);
}

.slot-tag--shield {
  color: #96dfb5;
  background: rgba(65, 180, 120, 0.14);
}

.effect-text {
  font-size: 0.8rem;
  color: var(--color-text-secondary);
  line-height: 1.45;
}

.rune-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
  padding-top: 8px;
  border-top: 1px solid var(--color-border-subtle);
  font-size: 0.75rem;
}

.cube-hint {
  color: var(--color-text-muted);
  font-weight: 500;
}

.cube-hint--max {
  color: var(--color-red-bright);
  font-weight: 700;
}

.inspect-link {
  color: var(--color-gold);
  font-weight: 600;
  opacity: 0.8;
  transition: opacity var(--transition-fast), transform var(--transition-fast);
}

.rune-card:hover .inspect-link {
  opacity: 1;
  transform: translateX(2px);
}
</style>
