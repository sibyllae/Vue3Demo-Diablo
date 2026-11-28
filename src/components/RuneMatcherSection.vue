<template>
  <section class="view-shell" id="matcher-top">
    <div class="container">
      <div class="view-topbar">
        <div>
          <h1 class="obs-section-heading obs-section-heading--secondary">{{ t('matcher.title') }}</h1>
          <p class="obs-section-desc">{{ t('matcher.desc') }}</p>
        </div>
        <button type="button" class="hub-back-btn" @click="$emit('go-home')">
          ← {{ t('brand.hub') }}
        </button>
      </div>

      <div class="filter-panel matcher-panel">
        <div class="matcher-head">
          <span class="matcher-counter tabular-nums">
            {{ t('matcher.selectedCount', { count: ownedRunes.size }) }}
          </span>

          <div class="chip-row">
            <button type="button" class="obs-chip obs-chip--reset" @click="$emit('preset', 'clear')">
              {{ t('common.clear') }}
            </button>
            <button type="button" class="obs-chip" @click="$emit('preset', 'low')">
              {{ t('matcher.presetLow') }}
            </button>
            <button type="button" class="obs-chip" @click="$emit('preset', 'low-mid')">
              {{ t('matcher.presetMid') }}
            </button>
            <button type="button" class="obs-chip" @click="$emit('preset', 'all')">
              {{ t('common.all') }}
            </button>
          </div>
        </div>

        <!-- 33 Rune Stash Grid -->
        <div class="stash-grid">
          <button
            v-for="r in runes"
            :key="r.id"
            type="button"
            class="stash-tile"
            :class="{ selected: ownedRunes.has(r.name), high: r.tier === 'high' }"
            :aria-pressed="ownedRunes.has(r.name)"
            @click="$emit('toggle-rune', r.name)"
          >
            <span class="stash-idx tabular-nums">#{{ String(r.id).padStart(2, '0') }}</span>
            <span class="stash-name">{{ isZH ? r.nameTW : r.name }}</span>
            <span v-if="isZH" class="stash-code">{{ r.name }}</span>
          </button>
        </div>
      </div>

      <!-- Result Mode Tabs -->
      <div class="subcat-grid" role="tablist">
        <button
          type="button"
          class="subcat-tile tabular-nums"
          :class="{ active: resultTab === 'craftable' }"
          @click="resultTab = 'craftable'"
        >
          ✓ {{ t('matcher.tabCraftable', { count: results.craftable.length }) }}
        </button>
        <button
          type="button"
          class="subcat-tile tabular-nums"
          :class="{ active: resultTab === 'almost' }"
          @click="resultTab = 'almost'"
        >
          ⚡ {{ t('matcher.tabAlmost', { count: results.almostReady.length }) }}
        </button>
      </div>

      <div v-if="ownedRunes.size === 0" class="zero-state">
        <p class="zero-state-desc">{{ t('matcher.emptyPick') }}</p>
      </div>

      <div v-else-if="resultTab === 'craftable'">
        <div v-if="results.craftable.length > 0" class="match-cards">
          <article
            v-for="rw in results.craftable"
            :key="rw.id"
            class="match-card match-card--ready"
          >
            <div class="match-top">
              <button
                type="button"
                class="match-title-link"
                @click="$emit('jump-runeword', rw.name)"
              >
                {{ isZH ? `${rw.nameTW} (${rw.name})` : `${rw.name} (${rw.nameTW})` }} →
              </button>
              <span class="match-meta tabular-nums">{{ rw.sockets }}S · Lv {{ rw.level }}</span>
            </div>

            <div class="token-strip">
              <button
                v-for="(rn, idx) in rw.runes"
                :key="`${rw.id}-${rn}-${idx}`"
                type="button"
                class="rune-badge-btn"
                @click="$emit('inspect-rune', rn)"
              >
                {{ rn }}
              </button>
            </div>

            <p class="match-bases">{{ rw.itemTypes[langKey].join(' · ') }}</p>
          </article>
        </div>
        <div v-else class="zero-state">
          <p class="zero-state-desc">{{ t('common.zeroTitle') }}</p>
        </div>
      </div>

      <div v-else>
        <div v-if="results.almostReady.length > 0" class="match-cards">
          <article
            v-for="entry in results.almostReady"
            :key="entry.runeword.id"
            class="match-card match-card--almost"
          >
            <div class="match-top">
              <button
                type="button"
                class="match-title-link"
                @click="$emit('jump-runeword', entry.runeword.name)"
              >
                {{ isZH ? `${entry.runeword.nameTW} (${entry.runeword.name})` : entry.runeword.name }} →
              </button>
              <span class="missing-pill">
                {{ t('matcher.missingOne', { rune: entry.missingRune }) }}
              </span>
            </div>

            <div class="token-strip">
              <button
                v-for="(rn, idx) in entry.runeword.runes"
                :key="`${entry.runeword.id}-${rn}-${idx}`"
                type="button"
                class="rune-badge-btn"
                :class="{ 'rune-badge-btn--missing': !ownedRunes.has(rn) }"
                @click="$emit('inspect-rune', rn)"
              >
                {{ rn }}
              </button>
            </div>

            <p class="match-bases">{{ entry.runeword.itemTypes[langKey].join(' · ') }}</p>
          </article>
        </div>
        <div v-else class="zero-state">
          <p class="zero-state-desc">{{ t('common.zeroTitle') }}</p>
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

defineEmits(['go-home', 'toggle-rune', 'preset', 'inspect-rune', 'jump-runeword'])

const { t, isZH, langKey } = useI18n()
const resultTab = ref('craftable')
</script>

<style scoped>
.matcher-panel {
  gap: 12px;
}

.matcher-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.matcher-counter {
  font-size: 13px;
  font-weight: 600;
  color: var(--semantic-craft);
}

.stash-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 5px;
}

@media (min-width: 640px) {
  .stash-grid {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .stash-grid {
    grid-template-columns: repeat(11, minmax(0, 1fr));
  }
}

.stash-tile {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  padding: 6px 8px;
  background: var(--bg-media-well);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  text-align: left;
  transition: background-color var(--transition-fast), border-color var(--transition-fast);
}

.stash-tile:hover {
  background: var(--bg-surface-hover);
  border-color: var(--border-strong);
}

.stash-tile.selected {
  background: rgba(232, 146, 73, 0.16);
  border-color: var(--semantic-craft);
}

.stash-tile.high.selected {
  background: rgba(255, 107, 107, 0.16);
  border-color: var(--semantic-danger);
}

.stash-idx {
  font-size: 10.5px;
  color: var(--text-muted);
}

.stash-name {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--text-primary);
}

.stash-code {
  font-size: 11px;
  color: var(--text-secondary);
}

.match-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr));
  gap: 10px;
}

.match-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.match-card--ready {
  border-left: 3px solid var(--semantic-group);
}

.match-card--almost {
  border-left: 3px solid var(--semantic-warning);
}

.match-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
}

.match-title-link {
  font-size: 14px;
  font-weight: 600;
  color: var(--semantic-highlight);
  text-align: left;
}

.match-title-link:hover {
  text-decoration: underline;
}

.match-meta {
  font-size: 11.5px;
  color: var(--text-muted);
  white-space: nowrap;
}

.missing-pill {
  font-size: 11px;
  font-weight: 600;
  color: var(--semantic-danger);
  background: rgba(255, 107, 107, 0.12);
  border: 1px solid rgba(255, 107, 107, 0.4);
  padding: 1px 6px;
  border-radius: var(--radius-sm);
  white-space: nowrap;
}

.rune-badge-btn--missing {
  color: var(--semantic-danger);
  background: rgba(255, 107, 107, 0.1);
  border: 1px dashed rgba(255, 107, 107, 0.5);
}

.match-bases {
  font-size: 12px;
  color: var(--text-secondary);
}
</style>
