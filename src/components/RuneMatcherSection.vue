<template>
  <section class="section" id="matcher">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">{{ t('matcher.title') }}</h2>
        <p class="section-subtitle">{{ t('matcher.subtitle') }}</p>
      </div>

      <div class="matcher-shell card">
        <div class="matcher-controls">
          <div class="matcher-summary tabular-nums">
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

        <!-- 33 Rune Stash Grid -->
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
            <span class="picker-id tabular-nums">{{ String(r.id).padStart(2, '0') }}</span>
            <span class="picker-name">{{ isZH ? r.nameTW : r.name }}</span>
            <span v-if="isZH" class="picker-en">{{ r.name }}</span>
          </button>
        </div>

        <!-- Results Sub-Tabs -->
        <div class="sub-tabs matcher-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            :aria-selected="resultTab === 'craftable'"
            class="sub-tab"
            :class="{ active: resultTab === 'craftable' }"
            @click="resultTab = 'craftable'"
          >
            {{ t('matcher.tabCraftable', { count: results.craftable.length }) }}
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="resultTab === 'almost'"
            class="sub-tab"
            :class="{ active: resultTab === 'almost' }"
            @click="resultTab = 'almost'"
          >
            {{ t('matcher.tabAlmost', { count: results.almostReady.length }) }}
          </button>
        </div>

        <div v-if="ownedRunes.size === 0" class="matcher-empty">
          {{ t('matcher.emptyPick') }}
        </div>

        <div v-else-if="resultTab === 'craftable'">
          <div v-if="results.craftable.length > 0" class="matcher-grid">
            <article
              v-for="rw in results.craftable"
              :key="rw.id"
              class="match-item match-item--ready"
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

              <p class="match-bases">{{ rw.itemTypes[langKey].join(' · ') }}</p>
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

              <p class="match-bases">{{ entry.runeword.itemTypes[langKey].join(' · ') }}</p>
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
  gap: 18px;
}

.matcher-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.summary-label {
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--color-rune-bright);
}

.rune-picker-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(116px, 1fr));
  gap: 5px;
}

.picker-chip {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 8px;
  border-radius: 2px;
  background: var(--color-bg-recessed);
  border: 1px solid var(--color-border-subtle);
  font-size: 0.78rem;
  text-align: left;
  transition: border-color var(--transition-fast), background-color var(--transition-fast);
}

.picker-chip:hover {
  border-color: var(--color-border-hover);
  background: #1a1510;
}

.picker-chip.selected {
  background: var(--color-rune-bg);
  border-color: var(--color-rune);
}

.picker-chip--high {
  border-color: rgba(142, 36, 41, 0.3);
}

.picker-chip--high.selected {
  background: var(--color-red-bg);
  border-color: var(--color-red-bright);
}

.picker-id {
  font-size: 0.68rem;
  color: var(--color-text-muted);
}

.picker-name {
  font-weight: 600;
  color: var(--color-text-secondary);
}

.picker-chip.selected .picker-name {
  color: var(--color-rune-bright);
}

.picker-chip--high.selected .picker-name {
  color: #f0a898;
}

.picker-en {
  font-size: 0.68rem;
  color: var(--color-text-muted);
  margin-left: auto;
}

.matcher-tabs {
  margin-bottom: 0;
}

.matcher-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(265px, 1fr));
  gap: 10px;
}

.match-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px 13px;
  border-radius: 2px;
  background: var(--color-bg-recessed);
  border: 1px solid var(--color-border);
}

.match-item--ready {
  border-left: 2px solid var(--color-set);
}

.match-item--almost {
  border-left: 2px solid var(--color-red);
}

.match-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
}

.match-name {
  font-family: var(--font-display);
  font-size: 0.96rem;
  font-weight: 700;
  color: var(--color-gold-bright);
}

.match-sub {
  display: block;
  font-size: 0.72rem;
  color: var(--color-text-muted);
}

.match-meta {
  font-size: 0.72rem;
  color: var(--color-text-muted);
  white-space: nowrap;
}

.missing-badge {
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--color-red-bright);
  background: var(--color-red-bg);
  border: 1px solid var(--color-red-border);
  padding: 1px 7px;
  border-radius: 2px;
  white-space: nowrap;
}

.match-runes {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.mini-rune {
  font-family: var(--font-display);
  font-size: 0.72rem;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 2px;
}

.mini-rune.owned {
  color: var(--color-rune-bright);
  background: var(--color-rune-bg);
  border: 1px solid var(--color-rune-border);
}

.mini-rune.missing {
  color: var(--color-red-bright);
  background: var(--color-red-bg);
  border: 1px dashed var(--color-red-border);
}

.match-bases {
  font-size: 0.75rem;
  color: var(--color-text-secondary);
}

.matcher-empty {
  text-align: center;
  padding: 24px 0;
  color: var(--color-text-muted);
  font-size: 0.88rem;
}
</style>
