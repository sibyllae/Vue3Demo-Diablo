<template>
  <section class="view-shell" id="translations-top">
    <div class="container">
      <div class="view-topbar">
        <div>
          <h1 class="obs-section-heading">{{ t('trans.title') }}</h1>
          <p class="obs-section-desc">{{ t('trans.desc') }}</p>
        </div>
      </div>

      <div class="filter-panel">
        <div class="filter-search-row">
          <div class="filter-input-wrap">
            <D2Icon name="search" :size="15" class="filter-input-icon" />
            <input
              v-model="filters.transQ"
              type="search"
              class="filter-input"
              :placeholder="t('trans.search')"
              autocomplete="off"
            />
            <button
              v-if="filters.transQ"
              type="button"
              class="filter-input-clear"
              @click="filters.transQ = ''"
            >
              ✕
            </button>
          </div>

          <div class="filter-status-bar">
            <button
              type="button"
              class="obs-chip obs-chip--mode"
              :class="{ active: filters.transOnlyChanged }"
              @click="filters.transOnlyChanged = !filters.transOnlyChanged"
            >
              Δ {{ t('trans.onlyChanged') }}
            </button>

            <span class="filter-count tabular-nums" aria-live="polite">
              {{ t('common.showing', { shown: filteredRows.length, total: translationEntries.length }) }}
            </span>

            <button
              v-if="hasActiveFilters"
              type="button"
              class="obs-chip obs-chip--reset"
              @click="resetFilters"
            >
              {{ t('common.clear') }}
            </button>
          </div>
        </div>

        <div class="filter-group-row">
          <div class="chip-row">
            <button
              v-for="cat in categoryChips"
              :key="cat.value"
              type="button"
              class="obs-chip"
              :class="{ active: filters.transCat === cat.value }"
              @click="filters.transCat = cat.value"
            >
              {{ t(cat.labelKey) }}
            </button>
          </div>
        </div>
      </div>

      <div v-if="filteredRows.length > 0" class="obs-table-wrap">
        <table class="obs-table tabular-nums">
          <thead>
            <tr>
              <th>{{ t('trans.col.cat') }}</th>
              <th>{{ t('trans.col.d2r') }}</th>
              <th>{{ t('trans.col.legacy') }}</th>
              <th>{{ t('trans.col.en') }}</th>
              <th>{{ t('trans.col.note') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="row in filteredRows"
              :id="row.id"
              :key="row.id"
              :class="{
                'obs-row--diff': row.changed,
                'row-pulsing': pulsedSlug === row.id,
              }"
              @mouseenter="onRowHover($event, row)"
              @mousemove="moveTooltip($event)"
              @mouseleave="hideTooltip"
            >
              <td>
                <span class="legacy-badge">{{ t(`trans.cat.${row.category}`) }}</span>
              </td>
              <td class="col-d2r" :class="`col-d2r--${row.category}`">
                {{ row.d2rTW }}
                <span v-if="row.changed" class="diff-dot" title="Changed in D2R">Δ</span>
              </td>
              <td class="col-legacy">{{ row.legacyTW }}</td>
              <td class="col-en">{{ row.en }}</td>
              <td class="col-note">
                <span>{{ row.note[langKey] }}</span>
                <button
                  v-if="row.link"
                  type="button"
                  class="table-jump-link"
                  @click="$emit('navigate-link', row.link)"
                >
                  檢視 →
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-else class="zero-state">
        <p class="zero-state-title">{{ t('common.zeroTitle') }}</p>
        <button type="button" class="zero-reset-btn" @click="resetFilters">
          {{ t('common.clear') }}
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { translationEntries } from '../data/translations.js'
import { useI18n } from '../composables/useI18n.js'
import { useGameTooltip } from '../composables/useGameTooltip.js'
import D2Icon from './D2Icon.vue'

const { filters, pulsedSlug = '' } = defineProps({
  filters: { type: Object, required: true },
  pulsedSlug: { type: String, default: '' },
})

defineEmits(['navigate-link'])

const { t, langKey } = useI18n()
const { showRuneTooltip, showRunewordTooltip, moveTooltip, hideTooltip } = useGameTooltip()

const categoryChips = [
  { value: 'all', labelKey: 'trans.cat.all' },
  { value: 'runeword', labelKey: 'trans.cat.runeword' },
  { value: 'rune', labelKey: 'trans.cat.rune' },
  { value: 'base', labelKey: 'trans.cat.base' },
  { value: 'unique', labelKey: 'trans.cat.unique' },
  { value: 'set', labelKey: 'trans.cat.set' },
  { value: 'term', labelKey: 'trans.cat.term' },
]

function onRowHover(event, row) {
  if (row.category === 'runeword') {
    showRunewordTooltip(event, row.en)
  } else if (row.category === 'rune') {
    const cleanRune = row.en.replace(/\s*Rune$/i, '')
    showRuneTooltip(event, cleanRune)
  }
}

const filteredRows = computed(() => {
  const q = filters.transQ.trim().toLowerCase()
  return translationEntries.filter((row) => {
    if (filters.transCat !== 'all' && row.category !== filters.transCat) return false
    if (filters.transOnlyChanged && !row.changed) return false
    if (!q) return true
    return (
      row.d2rTW.toLowerCase().includes(q) ||
      row.legacyTW.toLowerCase().includes(q) ||
      row.en.toLowerCase().includes(q) ||
      (row.aliases || []).some((a) => a.toLowerCase().includes(q)) ||
      row.note.zh.toLowerCase().includes(q) ||
      row.note.en.toLowerCase().includes(q)
    )
  })
})

const hasActiveFilters = computed(
  () => filters.transQ.trim() !== '' || filters.transCat !== 'all' || filters.transOnlyChanged,
)

function resetFilters() {
  filters.transQ = ''
  filters.transCat = 'all'
  filters.transOnlyChanged = false
}
</script>

<style scoped>
.col-d2r {
  font-family: var(--font-serif);
  font-weight: 700;
  color: var(--d2-unique);
  white-space: nowrap;
}

.col-d2r--set {
  color: var(--d2-set);
}

.col-d2r--rune {
  color: var(--d2-craft);
}

.col-d2r--base {
  color: #c2bbb0;
}

.col-d2r--term {
  color: var(--d2-magic);
}

.diff-dot {
  margin-left: 4px;
  font-size: 11px;
  color: var(--d2-rare);
}

.col-legacy {
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
}

.col-en {
  font-family: var(--font-display);
  font-size: 12px;
  color: var(--text-secondary);
  white-space: nowrap;
}

.col-note {
  color: var(--text-secondary);
  min-width: 240px;
}

.table-jump-link {
  margin-left: 8px;
  font-size: 12px;
  font-weight: 700;
  color: var(--d2-unique);
  white-space: nowrap;
}

.table-jump-link:hover {
  color: var(--d2-unique-bright);
  text-decoration: underline;
}

.row-pulsing {
  outline: 2px solid var(--d2-unique);
}
</style>
