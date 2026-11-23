<template>
  <dialog
    ref="dialogEl"
    class="rune-dialog"
    :aria-labelledby="titleId"
    @cancel.prevent="close"
    @click="onBackdropClick"
  >
    <div v-if="rune" class="dialog-panel" @click.stop>
      <header class="dialog-header">
        <div class="dialog-title-wrap">
          <span class="dialog-id tabular-nums" :class="{ 'dialog-id--high': rune.tier === 'high' }">
            {{ String(rune.id).padStart(2, '0') }}
          </span>
          <div>
            <h3 :id="titleId" class="dialog-title">
              {{ isZH ? `${rune.nameTW} · ${rune.name}` : rune.name }}
            </h3>
            <p class="dialog-meta tabular-nums">
              {{ t('common.level') }} {{ rune.level || '—' }}
            </p>
          </div>
        </div>

        <button
          type="button"
          class="dialog-close"
          :aria-label="t('common.close')"
          @click="close"
        >
          ✕
        </button>
      </header>

      <section class="dialog-section">
        <h4 class="dialog-subtitle">{{ t('runeModal.effectsTitle') }}</h4>
        <div class="effects-grid">
          <div class="effect-box">
            <span class="effect-label">{{ t('runes.slot.weapon') }}</span>
            <p class="effect-val">{{ rune.weapon[langKey] }}</p>
          </div>
          <div class="effect-box">
            <span class="effect-label">{{ t('runes.slot.armor') }}</span>
            <p class="effect-val">{{ rune.armor[langKey] }}</p>
          </div>
          <div class="effect-box">
            <span class="effect-label">{{ t('runes.slot.shield') }}</span>
            <p class="effect-val">{{ rune.shield[langKey] }}</p>
          </div>
        </div>
      </section>

      <section class="dialog-section">
        <h4 class="dialog-subtitle">{{ t('runeModal.cubeTitle') }}</h4>
        <div class="cube-chain">
          <div v-if="prevRune" class="chain-card">
            <span class="chain-label">{{ t('runeModal.upgradeFrom') }}</span>
            <p class="chain-formula tabular-nums">
              {{ prevRune.cubeUpgrade.count }}× {{ prevRune.name }}
              <template v-if="prevRune.cubeUpgrade.gem">
                + {{ isZH ? prevRune.cubeUpgrade.gemTW : prevRune.cubeUpgrade.gem }}
              </template>
              → <strong>{{ rune.name }}</strong>
            </p>
          </div>

          <div v-if="rune.cubeUpgrade" class="chain-card chain-card--highlight">
            <span class="chain-label">{{ t('runeModal.upgradeTo') }}</span>
            <p class="chain-formula tabular-nums">
              {{ rune.cubeUpgrade.count }}× {{ rune.name }}
              + {{ rune.cubeUpgrade.gem ? (isZH ? rune.cubeUpgrade.gemTW : rune.cubeUpgrade.gem) : t('runeModal.noGem') }}
              → <strong>{{ rune.cubeUpgrade.nextRune }}</strong>
            </p>
          </div>
          <div v-else class="chain-card">
            <p class="chain-formula">{{ t('runeModal.maxTier') }}</p>
          </div>
        </div>
      </section>

      <section class="dialog-section">
        <h4 class="dialog-subtitle">
          {{ t('runeModal.usedIn', { count: matchingRunewords.length }) }}
        </h4>

        <div v-if="matchingRunewords.length > 0" class="rw-chip-list">
          <button
            v-for="rw in matchingRunewords"
            :key="rw.id"
            type="button"
            class="rw-chip"
            @click="$emit('filter-runewords', rune.name)"
          >
            <span class="rw-chip-name">{{ isZH ? rw.nameTW : rw.name }}</span>
            <span class="rw-chip-meta tabular-nums">{{ rw.sockets }}S · Lv {{ rw.level }}</span>
          </button>
        </div>
        <p v-else class="empty-note">{{ t('runeModal.noRunewords') }}</p>
      </section>

      <footer v-if="matchingRunewords.length > 0" class="dialog-footer">
        <button
          type="button"
          class="filter-action-btn"
          @click="$emit('filter-runewords', rune.name)"
        >
          {{ t('runeModal.filterByRune', { rune: rune.name }) }} →
        </button>
      </footer>
    </div>
  </dialog>
</template>

<script setup>
import { computed, watch, useId, useTemplateRef } from 'vue'
import { runes } from '../data/runes.js'
import { runewords } from '../data/runewords.js'
import { useI18n } from '../composables/useI18n.js'

const { rune = null } = defineProps({
  rune: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['close', 'filter-runewords'])

const { t, isZH, langKey } = useI18n()
const titleId = useId()
const dialogEl = useTemplateRef('dialogEl')

const prevRune = computed(() => {
  if (!rune || rune.id <= 1) return null
  return runes.find((r) => r.id === rune.id - 1) ?? null
})

const matchingRunewords = computed(() => {
  if (!rune) return []
  return runewords.filter((rw) => rw.runes.includes(rune.name))
})

const close = () => {
  emit('close')
}

const onBackdropClick = (e) => {
  if (e.target === dialogEl.value) {
    close()
  }
}

watch(
  () => rune,
  (next) => {
    const el = dialogEl.value
    if (!el) return
    if (next && !el.open) {
      el.showModal()
    } else if (!next && el.open) {
      el.close()
    }
  },
)
</script>

<style scoped>
.rune-dialog {
  margin: auto;
  max-width: 580px;
  width: calc(100% - 2rem);
  padding: 0;
  border: 1px solid var(--color-border-hover);
  border-radius: var(--radius-md);
  background: #120f0c;
  color: var(--color-text-primary);
  box-shadow: inset 0 0 0 1px rgba(255, 232, 190, 0.05), var(--shadow-lg);
}

.rune-dialog::backdrop {
  background: rgba(5, 4, 3, 0.82);
}

.dialog-panel {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.dialog-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
  padding-bottom: 14px;
  border-bottom: 1px solid var(--color-border-subtle);
}

.dialog-title-wrap {
  display: flex;
  align-items: center;
  gap: 12px;
}

.dialog-id {
  width: 42px;
  height: 42px;
  border-radius: 2px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-display);
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--color-rune-bright);
  background: var(--color-bg-recessed);
  border: 1px solid var(--color-rune-border);
}

.dialog-id--high {
  color: #f0a898;
  border-color: var(--color-red-border);
  background: #1a0d0d;
}

.dialog-title {
  font-family: var(--font-display);
  font-size: 1.25rem;
  color: var(--color-rune-bright);
  line-height: 1.2;
}

.dialog-meta {
  font-size: 0.8rem;
  color: var(--color-text-secondary);
  margin-top: 2px;
}

.dialog-close {
  width: 30px;
  height: 30px;
  border-radius: 2px;
  background: var(--color-bg-recessed);
  border: 1px solid var(--color-border);
  color: var(--color-text-secondary);
  font-size: 0.84rem;
}

.dialog-close:hover {
  border-color: var(--color-border-hover);
  color: var(--color-text-primary);
}

.dialog-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dialog-subtitle {
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-gold-dim);
}

.effects-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.effect-box {
  padding: 10px 11px;
  border-radius: 2px;
  background: var(--color-bg-recessed);
  border: 1px solid var(--color-border-subtle);
}

.effect-label {
  display: block;
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--color-text-muted);
  margin-bottom: 4px;
}

.effect-val {
  font-size: 0.82rem;
  color: var(--color-magic);
  line-height: 1.4;
}

.cube-chain {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.chain-card {
  padding: 9px 12px;
  border-radius: 2px;
  background: var(--color-bg-recessed);
  border: 1px solid var(--color-border-subtle);
}

.chain-card--highlight {
  border-color: var(--color-rune-border);
  background: var(--color-rune-bg);
}

.chain-label {
  font-size: 0.7rem;
  color: var(--color-text-muted);
}

.chain-formula {
  font-size: 0.86rem;
  color: var(--color-text-primary);
  margin-top: 2px;
}

.chain-formula strong {
  color: var(--color-rune-bright);
}

.rw-chip-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.rw-chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 10px;
  border-radius: 2px;
  background: var(--color-bg-recessed);
  border: 1px solid var(--color-border);
  font-size: 0.8rem;
  transition: border-color var(--transition-fast), background-color var(--transition-fast);
}

.rw-chip:hover {
  border-color: var(--color-gold);
  background: #1b1611;
}

.rw-chip-name {
  font-weight: 600;
  color: var(--color-gold-bright);
}

.rw-chip-meta {
  font-size: 0.72rem;
  color: var(--color-text-muted);
}

.empty-note {
  font-size: 0.82rem;
  color: var(--color-text-muted);
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  padding-top: 12px;
  border-top: 1px solid var(--color-border-subtle);
}

.filter-action-btn {
  padding: 8px 16px;
  border-radius: 2px;
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--color-gold-glow);
  background: linear-gradient(180deg, rgba(184, 155, 98, 0.24), rgba(124, 103, 66, 0.16));
  border: 1px solid var(--color-gold);
  transition: background-color var(--transition-fast);
}

.filter-action-btn:hover {
  background: linear-gradient(180deg, rgba(184, 155, 98, 0.34), rgba(124, 103, 66, 0.24));
}

@media (max-width: 600px) {
  .effects-grid {
    grid-template-columns: 1fr;
  }
}
</style>
