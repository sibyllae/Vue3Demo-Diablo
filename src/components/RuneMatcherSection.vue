<template>
  <section class="section" id="matcher">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">{{ t('matcher.title') }}</h2>
        <p class="section-subtitle">{{ t('matcher.subtitle') }}</p>
        <hr class="separator" />
      </div>

      <div class="matcher-shell card">
        <div class="matcher-controls">
          <div class="matcher-summary">
            <span class="summary-label">{{ t('matcher.selectedCount', { count: ownedRunes.size }) }}</span>
          </div>

          <div class="pill-group">
            <button type="button" class="pill-btn" @click="$emit('preset', 'clear')">
              {{ t('common.clear') }}
            </button>
            <button type="button" class="pill-btn" @click="$emit('preset', 'low')">
              {{ t('matcher.presetLow') }}
            </button>
            <button type="button" class="pill-btn" @click="$emit('preset', 'low-mid')">
              {{ t('matcher.presetMid') }}
            </button>
            <button type="button" class="pill-btn" @click="$emit('preset', 'all')">
              {{ t('common.all') }}
            </button>
          </div>
        </div>

        <!-- 33 Rune Toggle Grid -->
        <div class="rune-picker-grid">
          <button
            v-for="r in runes"
            :key="r.id"
            type="button"
            class="picker-chip"
            :class="[
              `picker-chip--${r.tier}`,
              { selected: ownedRunes.has(r.name) },
            ]"
            :aria-pressed="ownedRunes.has(r.name)"
            @click="$emit('toggle-rune', r.name)"
          >
            <span class="picker-id tabular-nums">#{{ r.id }}</span>
            <span class="picker-name">{{ isZH ? r.nameTW : r.name }}</span>
            <span v-if="isZH" class="picker-en">{{ r.name }}</span>
          </button>
        </div>

        <!-- Results Tabs -->
        <div class="matcher-results-head">
          <div class="pill-group" role="tablist">
            <button
              type="button"
              role="tab"
              :aria-selected="resultTab === 'craftable'"
              class="pill-btn"
              :class="{ active: resultTab === 'craftable' }"
              @click="resultTab = 'craftable'"
            >
              {{ t('matcher.tabCraftable', { count: results.craftable.length }) }}
            </button>
            <button
              type="button"
              role="tab"
              :aria-selected="resultTab === 'almost'"
              class="pill-btn"
              :class="{ active: resultTab === 'almost' }"
              @click="resultTab = 'almost'"
            >
              {{ t('matcher.tabAlmost', { count: results.almostReady.length }) }}
            </button>
          </div>
        </div>

        <div v-if="ownedRunes.size === 0" class="matcher-empty">
          {{ t('matcher.emptyPick') }}
        </div>

        <div v-else-if="resultTab === 'craftable'">
          <div v-if="results.craftable.length > 0" class="matcher-grid">
            <article
              v-for="rw in results.craftable"
              :key="rw.id"
              class="match-item"
            >
              <div class="match-head">
                <div>
                  <h3 class="match-name">{{ isZH ? rw.nameTW : rw.name }}</h3>
                  <span v-if="isZH" class="match-sub">{{ rw.name }}</span>
                </div>
                <span class="match-meta tabular-nums">{{ rw.sockets }}S · Lv {{ rw.level }}</span>
              </div>

              <div class="match-runes">
                <button
                  v-for="(rn, idx) in rw.runes"
                  :key="`${rw.id}-${rn}-${idx}`"
                  type="button"
                  class="mini-rune owned"
                  @click="$emit('inspect-rune', rn)"
                >
                  {{ rn }}
                </button>
              </div>

              <p class="match-bases">{{ rw.itemTypes[langKey].join(' / ') }}</p>
            </article>
          </div>
          <p v-else class="matcher-empty">{{ t('matcher.noneCraftable') }}</p>
        </div>

        <div v-else>
          <div v-if="results.almostReady.length > 0" class="matcher-grid">
            <article
              v-for="entry in results.almostReady"
              :key="entry.runeword.id"
              class="match-item match-item--almost"
            >
              <div class="match-head">
                <div>
                  <h3 class="match-name">{{ isZH ? entry.runeword.nameTW : entry.runeword.name }}</h3>
                  <span v-if="isZH" class="match-sub">{{ entry.runeword.name }}</span>
                </div>
                <span class="missing-badge">
                  {{ t('matcher.missingOne', { rune: entry.missingRune }) }}
                </span>
              </div>

              <div class="match-runes">
                <button
                  v-for="(rn, idx) in entry.runeword.runes"
                  :key="`${entry.runeword.id}-${rn}-${idx}`"
                  type="button"
                  class="mini-rune"
                  :class="ownedRunes.has(rn) ? 'owned' : 'missing'"
                  @click="$emit('inspect-rune', rn)"
                >
                  {{ rn }}
                </button>
              </div>

              <p class="match-bases">{{ entry.runeword.itemTypes[langKey].join(' / ') }}</p>
            </article>
          </div>
          <p v-else class="matcher-empty">{{ t('matcher.noneAlmost') }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { runes } from '../data/runes.js'
import { useI18n } from '../composables/useI18n.js'

const { ownedRunes, results } = defineProps({
  ownedRunes: { type: Object, required: true },
  results: { type: Object, required: true },
})

defineEmits(['toggle-rune', 'preset', 'inspect-rune'])

const { t, isZH, langKey } = useI18n()
const resultTab = ref('craftable')
</script>

<style scoped>
.matcher-shell {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.matcher-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
}

.summary-label {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--color-gold-bright);
}

.rune-picker-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
  gap: 6px;
}

.picker-chip {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 7px 9px;
  border-radius: var(--radius-sm);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--color-border-subtle);
  font-size: 0.78rem;
  text-align: left;
  transition: all var(--transition-fast);
}

.picker-chip:hover {
  border-color: var(--color-border-hover);
  background: rgba(212, 175, 55, 0.08);
}

.picker-chip.selected {
  background: linear-gradient(135deg, rgba(212, 175, 55, 0.28), rgba(212, 175, 55, 0.12));
  border-color: var(--color-gold-bright);
  box-shadow: 0 0 12px rgba(212, 175, 55, 0.18);
}

.picker-chip--high.selected {
  background: linear-gradient(135deg, rgba(196, 30, 58, 0.34), rgba(130, 18, 34, 0.2));
  border-color: var(--color-red-bright);
}

.picker-id {
  font-size: 0.7rem;
  color: var(--color-text-muted);
}

.picker-name {
  font-weight: 600;
  color: var(--color-text-primary);
}

.picker-en {
  font-size: 0.7rem;
  color: var(--color-text-secondary);
  margin-left: auto;
}

.matcher-results-head {
  padding-top: var(--space-sm);
  border-top: 1px solid var(--color-border-subtle);
}

.matcher-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: var(--space-sm);
}

.match-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px 14px;
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--color-border);
}

.match-item--almost {
  border-color: rgba(196, 30, 58, 0.25);
}

.match-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
}

.match-name {
  font-family: var(--font-display);
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--color-gold-bright);
}

.match-sub {
  display: block;
  font-size: 0.74rem;
  color: var(--color-text-muted);
}

.match-meta {
  font-size: 0.74rem;
  color: var(--color-text-secondary);
  white-space: nowrap;
}

.missing-badge {
  font-size: 0.72rem;
  font-weight: 700;
  color: #ff9ba8;
  background: rgba(196, 30, 58, 0.16);
  border: 1px solid rgba(196, 30, 58, 0.35);
  padding: 2px 8px;
  border-radius: var(--radius-pill);
  white-space: nowrap;
}

.match-runes {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.mini-rune {
  font-family: var(--font-display);
  font-size: 0.72rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 4px;
}

.mini-rune.owned {
  color: var(--color-gold-bright);
  background: rgba(212, 175, 55, 0.14);
  border: 1px solid rgba(212, 175, 55, 0.35);
}

.mini-rune.missing {
  color: #ff9ba8;
  background: rgba(196, 30, 58, 0.18);
  border: 1px dashed rgba(255, 110, 130, 0.5);
}

.match-bases {
  font-size: 0.76rem;
  color: var(--color-text-secondary);
}

.matcher-empty {
  text-align: center;
  padding: var(--space-lg) 0;
  color: var(--color-text-secondary);
  font-size: 0.9rem;
}
</style>
