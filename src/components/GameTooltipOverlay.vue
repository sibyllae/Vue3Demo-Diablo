<template>
  <Teleport to="body">
    <div
      v-if="tooltipState.visible && tooltipState.entity"
      class="d2-floating-tooltip"
      :style="{ transform: `translate3d(${tooltipState.x}px, ${tooltipState.y}px, 0)` }"
      role="tooltip"
      aria-hidden="true"
    >
      <!-- RUNE IN-GAME HOVER TOOLTIP -->
      <template v-if="tooltipState.kind === 'rune'">
        <div class="tt-head">
          <RuneStoneIcon :rune-id="tooltipState.entity.id" :tier="tooltipState.entity.tier" :size="32" />
          <div class="tt-rune-name">
            {{ isZH ? `${tooltipState.entity.nameTW}號符文 (${tooltipState.entity.name})` : `${tooltipState.entity.name} Rune` }}
          </div>
          <div class="tt-sub-grey tabular-nums">
            Rune #{{ String(tooltipState.entity.id).padStart(2, '0') }}
            <template v-if="legacyRune(tooltipState.entity)">
              · {{ t('common.legacy') }}：{{ legacyRune(tooltipState.entity) }}
            </template>
          </div>
          <div v-if="tooltipState.entity.level" class="tt-req tabular-nums">
            {{ t('common.level') }}: {{ tooltipState.entity.level }}
          </div>
        </div>

        <div class="tt-body tt-body--rune">
          <div class="tt-slot-row">
            <span class="tt-slot-key">{{ t('runes.slot.weapon') }}:</span>
            <span class="tt-slot-val">{{ tooltipState.entity.weapon[langKey] }}</span>
          </div>
          <div class="tt-slot-row">
            <span class="tt-slot-key">{{ t('runes.slot.armor') }}:</span>
            <span class="tt-slot-val">{{ tooltipState.entity.armor[langKey] }}</span>
          </div>
          <div class="tt-slot-row">
            <span class="tt-slot-key">{{ t('runes.slot.shield') }}:</span>
            <span class="tt-slot-val">{{ tooltipState.entity.shield[langKey] }}</span>
          </div>
        </div>

        <div v-if="tooltipState.entity.cubeUpgrade" class="tt-foot tabular-nums">
          {{ tooltipState.entity.cubeUpgrade.count }}× {{ tooltipState.entity.name }}
          <template v-if="tooltipState.entity.cubeUpgrade.gem">
            + {{ isZH ? tooltipState.entity.cubeUpgrade.gemTW : tooltipState.entity.cubeUpgrade.gem }}
          </template>
          → <span class="tt-next-rune">{{ tooltipState.entity.cubeUpgrade.nextRune }}</span>
        </div>
      </template>

      <!-- RUNEWORD IN-GAME HOVER TOOLTIP -->
      <template v-else-if="tooltipState.kind === 'runeword'">
        <div class="tt-head">
          <div class="tt-rw-name">
            {{ isZH ? tooltipState.entity.nameTW : tooltipState.entity.name }}
          </div>
          <div class="tt-rw-en">
            {{ isZH ? tooltipState.entity.name : tooltipState.entity.nameTW }}
          </div>
          <div class="tt-sub-grey">
            {{ tooltipState.entity.sockets }} {{ isZH ? '洞' : 'Sockets' }} · {{ tooltipState.entity.itemTypes[langKey].join(' / ') }}
          </div>
          <div class="tt-chant">
            '{{ tooltipState.entity.runes.join('') }}'
          </div>
          <div class="tt-req tabular-nums">
            {{ t('common.level') }}: {{ tooltipState.entity.level }}
          </div>
        </div>

        <div class="tt-body">
          <StatLine
            v-for="(prop, idx) in tooltipState.entity.properties[langKey]"
            :key="idx"
            :text="prop"
          />
        </div>
      </template>
    </div>
  </Teleport>
</template>

<script setup>
import { useGameTooltip } from '../composables/useGameTooltip.js'
import { useI18n } from '../composables/useI18n.js'
import { aliasByEnglishName } from '../data/translations.js'
import RuneStoneIcon from './RuneStoneIcon.vue'
import StatLine from './StatLine.vue'

const { tooltipState } = useGameTooltip()
const { t, isZH, langKey } = useI18n()

function legacyRune(r) {
  const tr = aliasByEnglishName.get(r.name.toLowerCase())
  return tr?.changed ? tr.legacyTW : ''
}
</script>

<style scoped>
.d2-floating-tooltip {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9999;
  width: max-content;
  max-width: min(344px, calc(100vw - 24px));
  pointer-events: none;
  background: rgba(5, 4, 4, 0.97);
  border: 1px solid #8a7044;
  box-shadow:
    inset 0 0 0 1px rgba(199, 179, 119, 0.14),
    0 14px 36px rgba(0, 0, 0, 0.88);
  border-radius: 2px;
  overflow: hidden;
}

.tt-head {
  padding: 10px 14px 8px;
  text-align: center;
  background: linear-gradient(180deg, rgba(42, 32, 20, 0.65) 0%, rgba(10, 8, 6, 0.92) 100%);
  border-bottom: 1px solid rgba(140, 114, 70, 0.28);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.tt-rw-name {
  font-family: var(--font-serif);
  font-size: 16px;
  font-weight: 700;
  color: var(--d2-unique);
  letter-spacing: 0.03em;
}

.tt-rw-en {
  font-family: var(--font-display);
  font-size: 11.5px;
  color: var(--text-secondary);
  letter-spacing: 0.05em;
}

.tt-rune-name {
  font-family: var(--font-serif);
  font-size: 15px;
  font-weight: 700;
  color: var(--d2-craft);
  margin-top: 2px;
}

.tt-sub-grey {
  font-size: 12px;
  color: var(--d2-socket);
}

.tt-chant {
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 700;
  color: var(--d2-unique-bright);
  letter-spacing: 0.04em;
  margin-top: 2px;
}

.tt-req {
  font-size: 11.5px;
  color: var(--text-primary);
}

.tt-body {
  padding: 9px 14px 11px;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 2.5px;
  font-size: 12.5px;
}

.tt-body--rune {
  text-align: left;
  gap: 5px;
}

.tt-slot-row {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.tt-slot-key {
  font-size: 11px;
  font-weight: 600;
  color: var(--d2-unique);
}

.tt-slot-val {
  font-size: 12.5px;
  color: var(--d2-magic);
}

.tt-foot {
  padding: 6px 12px;
  border-top: 1px solid rgba(67, 53, 35, 0.65);
  background: rgba(14, 11, 8, 0.95);
  font-size: 11.5px;
  color: var(--text-secondary);
  text-align: center;
}

.tt-next-rune {
  color: var(--d2-craft);
  font-weight: 700;
}
</style>
