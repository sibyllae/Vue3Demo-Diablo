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
          <span class="dialog-id tabular-nums">#{{ rune.id }}</span>
          <div>
            <h3 :id="titleId" class="dialog-title">
              {{ isZH ? `${rune.nameTW} (${rune.name})` : rune.name }}
            </h3>
            <p class="dialog-meta tabular-nums">
              {{ t('common.level') }}: {{ rune.level || '—' }}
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
            <p>{{ rune.weapon[langKey] }}</p>
          </div>
          <div class="effect-box">
            <span class="effect-label">{{ t('runes.slot.armor') }}</span>
            <p>{{ rune.armor[langKey] }}</p>
          </div>
          <div class="effect-box">
            <span class="effect-label">{{ t('runes.slot.shield') }}</span>
            <p>{{ rune.shield[langKey] }}</p>
          </div>
        </div>
      </section>

      <section class="dialog-section">
        <h4 class="dialog-subtitle">{{ t('runeModal.cubeTitle') }}</h4>
        <div class="cube-chain">
          <div v-if="prevRune" class="chain-card">
            <span class="chain-label">{{ t('runeModal.upgradeFrom') }}</span>
            <p class="chain-formula">
              {{ prevRune.cubeUpgrade.count }}× {{ prevRune.name }}
              <template v-if="prevRune.cubeUpgrade.gem">
                + {{ isZH ? prevRune.cubeUpgrade.gemTW : prevRune.cubeUpgrade.gem }}
              </template>
              → <strong>{{ rune.name }}</strong>
            </p>
          </div>

          <div v-if="rune.cubeUpgrade" class="chain-card chain-card--highlight">
            <span class="chain-label">{{ t('runeModal.upgradeTo') }}</span>
            <p class="chain-formula">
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
  border-radius: var(--radius-lg);
  background: #11111a;
  color: var(--color-text-primary);
  box-shadow: var(--specular-top), var(--shadow-lg);
}

.rune-dialog::backdrop {
  background: rgba(4, 4, 9, 0.78);
  backdrop-filter: blur(8px);
}

.dialog-panel {
  padding: var(--space-lg);
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.dialog-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
}

.dialog-title-wrap {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.dialog-id {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-display);
  font-weight: 700;
  color: var(--color-gold-bright);
  background: rgba(212, 175, 55, 0.14);
  border: 1px solid var(--color-border-hover);
}

.dialog-title {
  font-family: var(--font-display);
  font-size: 1.35rem;
  color: var(--color-gold-bright);
}

.dialog-meta {
  font-size: 0.84rem;
  color: var(--color-text-secondary);
}

.dialog-close {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.06);
  color: var(--color-text-secondary);
  font-size: 0.9rem;
}

.dialog-close:hover {
  background: rgba(255, 255, 255, 0.14);
  color: var(--color-text-primary);
}

.dialog-section {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.dialog-subtitle {
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.effects-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-sm);
}

.effect-box {
  padding: 10px 12px;
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--color-border-subtle);
  font-size: 0.83rem;
  color: var(--color-text-primary);
}

.effect-label {
  display: block;
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--color-gold);
  margin-bottom: 4px;
}

.cube-chain {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.chain-card {
  padding: 10px 14px;
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--color-border-subtle);
}

.chain-card--highlight {
  border-color: rgba(212, 175, 55, 0.3);
  background: rgba(212, 175, 55, 0.07);
}

.chain-label {
  font-size: 0.72rem;
  color: var(--color-text-muted);
}

.chain-formula {
  font-size: 0.88rem;
  color: var(--color-text-primary);
  margin-top: 2px;
}

.rw-chip-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.rw-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-radius: var(--radius-pill);
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--color-border-subtle);
  font-size: 0.82rem;
  transition: border-color var(--transition-fast), background var(--transition-fast);
}

.rw-chip:hover {
  border-color: var(--color-border-hover);
  background: rgba(212, 175, 55, 0.1);
}

.rw-chip-name {
  font-weight: 600;
  color: var(--color-gold-bright);
}

.rw-chip-meta {
  font-size: 0.74rem;
  color: var(--color-text-muted);
}

.empty-note {
  font-size: 0.84rem;
  color: var(--color-text-muted);
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  padding-top: var(--space-sm);
  border-top: 1px solid var(--color-border-subtle);
}

.filter-action-btn {
  padding: 9px 18px;
  border-radius: var(--radius-pill);
  font-size: 0.86rem;
  font-weight: 700;
  color: #0b0907;
  background: linear-gradient(135deg, var(--color-gold-bright), var(--color-gold));
}

@media (max-width: 600px) {
  .effects-grid {
    grid-template-columns: 1fr;
  }
}
</style>
