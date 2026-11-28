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
            #{{ String(rune.id).padStart(2, '0') }}
          </span>
          <div>
            <h3 :id="titleId" class="dialog-title">
              {{ isZH ? `${rune.nameTW} (${rune.name})` : `${rune.name} (${rune.nameTW})` }}
            </h3>
            <p class="dialog-meta tabular-nums">
              {{ t('common.level') }} Lv {{ rune.level || '—' }}
            </p>
          </div>
        </div>

        <button
          type="button"
          class="dialog-close"
          :aria-label="t('common.clear')"
          @click="close"
        >
          ✕
        </button>
      </header>

      <section class="dialog-section">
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
        <div class="cube-chain">
          <div v-if="prevRune" class="chain-card">
            <p class="chain-formula tabular-nums">
              {{ prevRune.cubeUpgrade.count }}× {{ prevRune.name }}
              <template v-if="prevRune.cubeUpgrade.gem">
                + {{ isZH ? prevRune.cubeUpgrade.gemTW : prevRune.cubeUpgrade.gem }}
              </template>
              → <strong>{{ rune.name }}</strong>
            </p>
          </div>

          <div v-if="rune.cubeUpgrade" class="chain-card chain-card--highlight">
            <p class="chain-formula tabular-nums">
              {{ rune.cubeUpgrade.count }}× {{ rune.name }}
              <template v-if="rune.cubeUpgrade.gem">
                + {{ isZH ? rune.cubeUpgrade.gemTW : rune.cubeUpgrade.gem }}
              </template>
              → <strong>{{ rune.cubeUpgrade.nextRune }}</strong>
            </p>
          </div>
          <div v-else class="chain-card">
            <p class="chain-formula">{{ t('runes.maxTier') }}</p>
          </div>
        </div>
      </section>

      <section v-if="matchingRunewords.length > 0" class="dialog-section">
        <div class="rw-chip-list">
          <button
            v-for="rw in matchingRunewords"
            :key="rw.id"
            type="button"
            class="crosslink-chip"
            @click="onJumpRuneword(rw.name)"
          >
            <span>{{ isZH ? rw.nameTW : rw.name }}</span>
            <span class="rw-chip-meta tabular-nums">{{ rw.sockets }}S · Lv {{ rw.level }}</span>
          </button>
        </div>
      </section>

      <footer v-if="matchingRunewords.length > 0" class="dialog-footer">
        <button
          type="button"
          class="zero-reset-btn"
          @click="$emit('filter-runewords', rune.name)"
        >
          {{ t('runes.bridgeRunewords', { rune: rune.name, count: matchingRunewords.length }) }}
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

const emit = defineEmits(['close', 'filter-runewords', 'jump-runeword'])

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

const close = () => emit('close')

const onJumpRuneword = (rwName) => {
  close()
  emit('jump-runeword', rwName)
}

const onBackdropClick = (e) => {
  if (e.target === dialogEl.value) close()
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
  width: calc(100% - 24px);
  padding: 0;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-lg);
  background: var(--bg-surface-elevated);
  color: var(--text-primary);
}

.rune-dialog::backdrop {
  background: rgba(0, 0, 0, 0.72);
}

.dialog-panel {
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dialog-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border-subtle);
}

.dialog-title-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
}

.dialog-id {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 700;
  color: var(--semantic-craft);
  background: var(--bg-media-well);
  border: 1px solid rgba(232, 146, 73, 0.4);
}

.dialog-id--high {
  color: var(--semantic-danger);
  border-color: rgba(255, 107, 107, 0.45);
}

.dialog-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--semantic-craft);
}

.dialog-meta {
  font-size: 12px;
  color: var(--text-secondary);
}

.dialog-close {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-sm);
  background: var(--bg-surface);
  border: 1px solid var(--border-strong);
  color: var(--text-secondary);
}

.effects-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

@media (max-width: 600px) {
  .effects-grid {
    grid-template-columns: 1fr;
  }
}

.effect-box {
  padding: 9px 10px;
  border-radius: var(--radius-md);
  background: var(--bg-media-well);
  border: 1px solid var(--border-subtle);
}

.effect-label {
  display: block;
  font-size: 11px;
  font-weight: 600;
  color: var(--text-muted);
  margin-bottom: 3px;
}

.effect-val {
  font-size: 12.5px;
  color: var(--semantic-attribute);
  line-height: 1.4;
}

.cube-chain {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.chain-card {
  padding: 8px 10px;
  border-radius: var(--radius-md);
  background: var(--bg-media-well);
  border: 1px solid var(--border-subtle);
  font-size: 13px;
}

.chain-card--highlight {
  border-color: rgba(232, 146, 73, 0.4);
}

.chain-formula strong {
  color: var(--semantic-craft);
}

.rw-chip-list {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.rw-chip-meta {
  font-size: 11px;
  color: var(--text-muted);
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  padding-top: 10px;
  border-top: 1px solid var(--border-subtle);
}
</style>
