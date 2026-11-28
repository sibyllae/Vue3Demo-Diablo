<template>
  <section class="view-shell" id="mercs-top">
    <div class="container">
      <div class="view-topbar">
        <div>
          <h1 class="obs-section-heading">{{ t('mercs.title') }}</h1>
          <p class="obs-section-desc">{{ t('mercs.desc') }}</p>
        </div>
      </div>

      <div class="card-stack">
        <article
          v-for="m in mercenaries"
          :id="m.id"
          :key="m.id"
          class="entity-card"
          :class="{ 'entity-card--pulsing': pulsedSlug === m.id }"
        >
          <div class="entity-header">
            <div class="entity-title-group">
              <h2 class="entity-title">{{ m.name[langKey] }}</h2>
              <span class="scope-badge">{{ m.act }}</span>
            </div>
            <div class="entity-actions">
              <CopyAnchorButton :slug="m.id" />
            </div>
          </div>

          <div class="entity-body">
            <div class="entity-well">
              <D2Icon name="mercs" :size="26" />
              <span class="merc-act">{{ m.act }}</span>
            </div>

            <div class="entity-specs">
              <div class="spec-kv">
                <span class="spec-key">Hire</span>
                <span class="spec-val">{{ m.hireDiff[langKey] }}</span>
              </div>
              <div class="spec-kv">
                <span class="spec-key">Aura</span>
                <span class="spec-val stat-range">{{ m.aura[langKey] }}</span>
              </div>
              <div class="spec-kv">
                <span class="spec-key">{{ t('mercs.budget') }}</span>
                <div class="token-strip">
                  <button
                    v-for="rw in m.budgetGear"
                    :key="`b-${rw}`"
                    type="button"
                    class="crosslink-chip"
                    @mouseenter="showRunewordTooltip($event, rw)"
                    @mousemove="moveTooltip($event)"
                    @mouseleave="hideTooltip"
                    @click="$emit('jump-runeword', rw)"
                  >
                    {{ rw }} →
                  </button>
                </div>
              </div>
              <div class="spec-kv">
                <span class="spec-key">{{ t('mercs.bis') }}</span>
                <div class="token-strip">
                  <button
                    v-for="rw in m.bisGear"
                    :key="`bis-${rw}`"
                    type="button"
                    class="rune-badge-btn"
                    @mouseenter="showRunewordTooltip($event, rw)"
                    @mousemove="moveTooltip($event)"
                    @mouseleave="hideTooltip"
                    @click="$emit('jump-runeword', rw)"
                  >
                    {{ rw }} →
                  </button>
                </div>
              </div>
            </div>

            <div class="entity-mods">
              <span class="mod-group-label">{{ m.skills[langKey] }}</span>
              <p class="merc-prose">{{ m.summary[langKey] }}</p>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { mercenaries } from '../data/mercsAndFarming.js'
import { useI18n } from '../composables/useI18n.js'
import { useGameTooltip } from '../composables/useGameTooltip.js'
import CopyAnchorButton from './CopyAnchorButton.vue'
import D2Icon from './D2Icon.vue'

defineProps({
  pulsedSlug: { type: String, default: '' },
})

defineEmits(['jump-runeword'])

const { t, langKey } = useI18n()
const { showRunewordTooltip, moveTooltip, hideTooltip } = useGameTooltip()
</script>

<style scoped>
.merc-act {
  font-family: var(--font-display);
  font-size: 11.5px;
  font-weight: 700;
  color: var(--d2-unique);
  letter-spacing: 0.05em;
}

.merc-prose {
  font-size: 13px;
  color: var(--text-primary);
  line-height: 1.55;
}
</style>
