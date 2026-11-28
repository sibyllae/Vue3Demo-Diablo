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
          <div class="dialog-stone-frame">
            <RuneStoneIcon :rune-id="rune.id" :tier="rune.tier" :size="40" />
          </div>
          <div>
            <h3 :id="titleId" class="dialog-title">
              {{ isZH ? `${rune.nameTW}號符文 (${rune.name})` : `${rune.name} Rune (${rune.nameTW})` }}
            </h3>
            <p class="dialog-meta tabular-nums">
              #{{ String(rune.id).padStart(2, '0') }} · {{ t('common.level') }}: {{ rune.level || '—' }}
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
            @mouseenter="showRunewordTooltip($event, rw)"
            @mousemove="moveTooltip($event)"
            @mouseleave="hideTooltip"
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
import { useGameTooltip } from '../composables/useGameTooltip.js'
import RuneStoneIcon from './RuneStoneIcon.vue'

const { rune = null } = defineProps({
  rune: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['close', 'filter-runewords', 'jump-runeword'])

const { t, isZH, langKey } = useI18n()
const { showRunewordTooltip, moveTooltip, hideTooltip } = useGameTooltip()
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
  hideTooltip()
  emit('close')
}

const onJumpRuneword = (rwName) => {
  hideTooltip()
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
  max-width: 590px;
  width: calc(100% - 24px);
  padding: 0;
  border: 1px solid var(--border-gold);
  border-radius: var(--radius-md);
  background: #0d0a08;
  color: var(--text-primary);
  box-shadow:
    inset 0 0 0 1px rgba(199, 179, 119, 0.14),
    0 20px 56px rgba(0, 0, 0, 0.92);
}

.rune-dialog::backdrop {
  background: rgba(0, 0, 0, 0.8);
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
  gap: 12px;
}

.dialog-stone-frame {
  width: 52px;
  height: 52px;
  border-radius: var(--radius-sm);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #080706;
  border: 1px solid var(--border-strong);
}

.dialog-title {
  font-family: var(--font-serif);
  font-size: 17px;
  font-weight: 700;
  color: var(--d2-craft);
}

.dialog-meta {
  font-size: 12px;
  color: var(--text-secondary);
}

.dialog-close {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-sm);
  background: #15110d;
  border: 1px solid var(--border-strong);
  color: var(--text-secondary);
}

.dialog-close:hover {
  border-color: var(--d2-unique);
  color: var(--d2-unique-bright);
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
  padding: 10px 11px;
  border-radius: var(--radius-sm);
  background: #080706;
  border: 1px solid var(--border-subtle);
}

.effect-label {
  display: block;
  font-size: 11px;
  font-weight: 700;
  color: var(--d2-unique);
  margin-bottom: 3px;
}

.effect-val {
  font-size: 12.5px;
  color: var(--d2-magic);
  line-height: 1.45;
}

.cube-chain {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.chain-card {
  padding: 8px 11px;
  border-radius: var(--radius-sm);
  background: #080706;
  border: 1px solid var(--border-subtle);
  font-size: 13px;
}

.chain-card--highlight {
  border-color: rgba(240, 142, 44, 0.45);
}

.chain-formula strong {
  color: var(--d2-craft);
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
