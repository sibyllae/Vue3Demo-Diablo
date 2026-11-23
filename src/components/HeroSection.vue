<template>
  <section class="masthead" id="hero">
    <div class="container masthead-inner">
      <div class="masthead-identity">
        <p class="masthead-eyebrow">{{ t('hero.eyebrow') }}</p>
        <h1 class="masthead-title">
          {{ t('hero.title1') }}<span class="masthead-colon">：</span><span class="masthead-accent">{{ t('hero.title2') }}</span>
        </h1>
        <p class="masthead-subtitle">{{ t('hero.subtitle') }}</p>
      </div>

      <div class="masthead-ledger">
        <button
          type="button"
          class="ledger-cell"
          :class="{ active: activeTab === 'runes' }"
          @click="$emit('select-tab', 'runes')"
        >
          <span class="ledger-value tabular-nums">{{ totalRunes }}</span>
          <span class="ledger-label">{{ t('nav.runes') }}</span>
        </button>

        <button
          type="button"
          class="ledger-cell"
          :class="{ active: activeTab === 'runewords' }"
          @click="$emit('select-tab', 'runewords')"
        >
          <span class="ledger-value ledger-value--gold tabular-nums">{{ totalRunewords }}</span>
          <span class="ledger-label">{{ t('nav.runewords') }}</span>
        </button>

        <button
          type="button"
          class="ledger-cell"
          :class="{ active: activeTab === 'cube' }"
          @click="$emit('select-tab', 'cube')"
        >
          <span class="ledger-value tabular-nums">{{ totalCubeRecipes }}</span>
          <span class="ledger-label">{{ t('nav.cube') }}</span>
        </button>

        <button
          type="button"
          class="ledger-cell ledger-cell--search"
          @click="$emit('focus-search')"
        >
          <kbd class="ledger-kbd">/</kbd>
          <span class="ledger-label">{{ t('hero.statShortcut') }}</span>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from '../composables/useI18n.js'

const {
  totalRunes = 33,
  totalRunewords = 98,
  totalCubeRecipes = 16,
  activeTab = 'runes',
} = defineProps({
  totalRunes: { type: Number, default: 33 },
  totalRunewords: { type: Number, default: 98 },
  totalCubeRecipes: { type: Number, default: 16 },
  activeTab: { type: String, default: 'runes' },
})

defineEmits(['focus-search', 'select-tab'])

const { t } = useI18n()
</script>

<style scoped>
.masthead {
  background: linear-gradient(180deg, #14100d 0%, #0e0b09 100%);
  border-bottom: 1px solid var(--color-border);
  padding: 20px 0;
}

.masthead-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-lg);
  flex-wrap: wrap;
}

.masthead-identity {
  min-width: 0;
}

.masthead-eyebrow {
  font-family: var(--font-display);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: var(--color-gold-dim);
  text-transform: uppercase;
  margin-bottom: 4px;
}

.masthead-title {
  font-family: var(--font-display);
  font-size: clamp(1.35rem, 2.5vw, 1.85rem);
  font-weight: 900;
  color: var(--color-text-primary);
  letter-spacing: 0.04em;
  line-height: 1.2;
}

.masthead-colon {
  color: var(--color-gold-dim);
  font-weight: 600;
}

.masthead-accent {
  color: var(--color-gold-bright);
}

.masthead-subtitle {
  margin-top: 4px;
  font-size: 0.84rem;
  color: var(--color-text-secondary);
}

.masthead-ledger {
  display: grid;
  grid-template-columns: repeat(4, minmax(84px, auto));
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-bg-recessed);
  overflow: hidden;
}

.ledger-cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  padding: 10px 16px;
  border-right: 1px solid var(--color-border-subtle);
  transition: background-color var(--transition-fast);
}

.ledger-cell:last-child {
  border-right: none;
}

.ledger-cell:hover {
  background: #191410;
}

.ledger-cell.active {
  background: rgba(184, 155, 98, 0.09);
}

.ledger-value {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1;
  color: var(--color-rune);
}

.ledger-value--gold {
  color: var(--color-gold-bright);
}

.ledger-kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 22px;
  padding: 0 6px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--color-gold-bright);
  background: #171310;
  border: 1px solid var(--color-border-hover);
  border-radius: 2px;
}

.ledger-label {
  font-size: 0.72rem;
  color: var(--color-text-secondary);
  white-space: nowrap;
}

@media (max-width: 720px) {
  .masthead {
    padding: 16px 0;
  }

  .masthead-ledger {
    width: 100%;
    grid-template-columns: repeat(4, 1fr);
  }

  .ledger-cell {
    padding: 8px 6px;
  }
}
</style>
