<template>
  <section class="view-shell" id="mercs-top">
    <div class="container">
      <div class="view-topbar">
        <div>
          <h1 class="obs-section-heading obs-section-heading--secondary">{{ t('mercs.title') }}</h1>
          <p class="obs-section-desc">{{ t('mercs.desc') }}</p>
        </div>
        <button type="button" class="hub-back-btn" @click="$emit('go-home')">
          ← {{ t('brand.hub') }}
        </button>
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
                    @click="$emit('jump-runeword', rw)"
                  >
                    {{ rw }} →
                  </button>
                </div>
              </div>
            </div>

            <div class="entity-mods">
              <StatLine :text="m.skills[langKey]" />
              <StatLine :text="m.summary[langKey]" />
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
import StatLine from './StatLine.vue'
import CopyAnchorButton from './CopyAnchorButton.vue'

const { pulsedSlug = '' } = defineProps({
  pulsedSlug: { type: String, default: '' },
})

defineEmits(['go-home', 'jump-runeword'])

const { t, langKey } = useI18n()
</script>

<style scoped>
.merc-act {
  font-size: 13px;
  font-weight: 700;
  color: var(--semantic-highlight);
}
</style>
