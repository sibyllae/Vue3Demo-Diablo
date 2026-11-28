<template>
  <section class="view-shell" id="runes-top">
    <div class="container">
      <div class="view-topbar">
        <div>
          <h1 class="obs-section-heading">{{ t('runes.title') }}</h1>
          <p class="obs-section-desc">{{ t('runes.desc') }}</p>
        </div>
        <button type="button" class="hub-back-btn" @click="$emit('go-home')">
          ← {{ t('brand.hub') }}
        </button>
      </div>

      <!-- Visual Sub-Category Switcher (SKILL Section 4.C) -->
      <div class="subcat-grid" role="tablist">
        <button
          v-for="tier in tierTiles"
          :key="tier.value"
          type="button"
          class="subcat-tile"
          :class="{ active: filters.runeTier === tier.value }"
          @click="filters.runeTier = tier.value"
        >
          <span class="subcat-icon" aria-hidden="true">◈</span>
          <span>{{ t(tier.labelKey) }}</span>
        </button>
      </div>

      <!-- Multi-Facet Combinatorial Filter Bar -->
      <div class="filter-panel">
        <div class="filter-search-row">
          <div class="filter-input-wrap">
            <svg class="filter-input-icon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              v-model="filters.runeQ"
              type="search"
              class="filter-input"
              :placeholder="t('runes.search')"
              autocomplete="off"
            />
            <button
              v-if="filters.runeQ"
              type="button"
              class="filter-input-clear"
              :aria-label="t('common.clear')"
              @click="filters.runeQ = ''"
            >
              ✕
            </button>
          </div>

          <div class="filter-status-bar">
            <button
              type="button"
              class="obs-chip"
              :class="{ active: filters.runeUncollected }"
              @click="filters.runeUncollected = !filters.runeUncollected"
            >
              {{ t('chronicle.onlyUncollected') }}
            </button>

            <span class="filter-count tabular-nums" aria-live="polite">
              {{ t('common.showing', { shown: filteredRunes.length, total: runes.length }) }}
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
      </div>

      <!-- Inline Quick-Jump Tag Cloud (SKILL Section 4.E.4) -->
      <div v-if="filteredRunes.length > 0" class="jump-cloud">
        <span class="jump-cloud-label">{{ t('common.jumpIndex') }}</span>
        <button
          v-for="r in filteredRunes"
          :key="`jump-${r.id}`"
          type="button"
          class="jump-tag tabular-nums"
          @click="$emit('jump-slug', runeSlug(r))"
        >
          #{{ String(r.id).padStart(2, '0') }} {{ isZH ? r.nameTW : r.name }}
        </button>
      </div>

      <!-- 3-Zone Horizontal Data Cards -->
      <div v-if="filteredRunes.length > 0" class="card-stack">
        <article
          v-for="r in filteredRunes"
          :id="runeSlug(r)"
          :key="r.id"
          class="entity-card"
          :class="{
            'entity-card--pulsing': pulsedSlug === runeSlug(r),
            'entity-card--collected': collectedRuneIds.has(r.id),
          }"
        >
          <!-- 1. Header Strip -->
          <div class="entity-header">
            <div class="entity-title-group">
              <h2 class="entity-title entity-title--craft tabular-nums">
                #{{ String(r.id).padStart(2, '0') }}
                {{ isZH ? r.nameTW : r.name }}
                <span class="entity-canonical">({{ isZH ? r.name : r.nameTW }})</span>
              </h2>
              <span v-if="r.tier === 'high'" class="scope-badge">High Rune</span>
              <span v-if="legacyName(r)" class="legacy-badge">
                {{ t('common.legacy') }}：{{ legacyName(r) }}
              </span>
            </div>

            <div class="entity-actions">
              <button
                type="button"
                class="collect-toggle-btn"
                :class="{ active: collectedRuneIds.has(r.id) }"
                @click="$emit('toggle-collected', r.id)"
              >
                {{ collectedRuneIds.has(r.id) ? t('chronicle.collected') : t('chronicle.mark') }}
              </button>
              <CopyAnchorButton :slug="runeSlug(r)" />
            </div>
          </div>

          <!-- 2. 3-Zone Card Body -->
          <div class="entity-body">
            <!-- Zone 1: Visual Well -->
            <button
              type="button"
              class="entity-well rune-well"
              :class="`rune-well--${r.tier}`"
              @click="$emit('inspect-rune', r)"
            >
              <svg viewBox="0 0 36 36" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                <polygon points="18 3 31 10 28 31 8 31 5 10" fill="rgba(232, 146, 73, 0.08)" />
                <path d="M13 13l10 10M23 13l-10 7M18 9v16" />
              </svg>
              <span class="well-code tabular-nums">#{{ String(r.id).padStart(2, '0') }}</span>
            </button>

            <!-- Zone 2: Baseline Specs -->
            <div class="entity-specs">
              <div class="spec-kv">
                <span class="spec-key">{{ t('common.level') }}</span>
                <span class="spec-val">Lv {{ r.level }}</span>
              </div>
              <div class="spec-kv">
                <span class="spec-key">Code</span>
                <span class="spec-val">{{ r.nameTW }} · {{ r.name }} · #{{ String(r.id).padStart(2, '0') }}</span>
              </div>
              <div class="spec-kv">
                <span class="spec-key">{{ t('runes.upgrade') }}</span>
                <span v-if="r.cubeUpgrade" class="spec-val">
                  {{ r.cubeUpgrade.count }}× {{ r.name }}
                  <template v-if="r.cubeUpgrade.gem">
                    + {{ isZH ? r.cubeUpgrade.gemTW : r.cubeUpgrade.gem }}
                  </template>
                  →
                  <button
                    type="button"
                    class="crosslink-chip"
                    @click="$emit('jump-slug', makeSlug('rune', r.cubeUpgrade.nextRune))"
                  >
                    {{ r.cubeUpgrade.nextRune }}
                  </button>
                </span>
                <span v-else class="spec-val stat-range">{{ t('runes.maxTier') }}</span>
              </div>
            </div>

            <!-- Zone 3: Structured Modifiers -->
            <div class="entity-mods">
              <span class="mod-group-label">{{ t('runes.slot.weapon') }}:</span>
              <StatLine :text="r.weapon[langKey]" />

              <template v-if="r.armor[langKey] === r.shield[langKey]">
                <span class="mod-group-label">{{ t('runes.slot.armor') }} / {{ t('runes.slot.shield') }}:</span>
                <StatLine :text="r.armor[langKey]" />
              </template>
              <template v-else>
                <span class="mod-group-label">{{ t('runes.slot.armor') }}:</span>
                <StatLine :text="r.armor[langKey]" />
                <span class="mod-group-label">{{ t('runes.slot.shield') }}:</span>
                <StatLine :text="r.shield[langKey]" />
              </template>
            </div>
          </div>

          <!-- 3. Card Footer Bar -->
          <div class="entity-footer">
            <div class="footer-meta">
              <span>ID: r{{ String(r.id).padStart(2, '0') }}</span>
              <span>·</span>
              <span>Tier: {{ r.tier.toUpperCase() }}</span>
            </div>

            <button
              v-if="runewordCountMap[r.name] > 0"
              type="button"
              class="footer-bridge-btn tabular-nums"
              @click="$emit('filter-runewords-by-rune', r.name)"
            >
              {{ t('runes.bridgeRunewords', { rune: r.name, count: runewordCountMap[r.name] }) }}
            </button>
          </div>
        </article>
      </div>

      <!-- Zero-Result Recovery Card -->
      <div v-else class="zero-state">
        <p class="zero-state-title">{{ t('common.zeroTitle') }}</p>
        <p class="zero-state-desc">{{ t('common.zeroDesc') }}</p>
        <button type="button" class="zero-reset-btn" @click="resetFilters">
          {{ t('common.clear') }}
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { runes } from '../data/runes.js'
import { runewords } from '../data/runewords.js'
import { aliasByEnglishName } from '../data/translations.js'
import { makeSlug } from '../utils/formatters.js'
import { useI18n } from '../composables/useI18n.js'
import StatLine from './StatLine.vue'
import CopyAnchorButton from './CopyAnchorButton.vue'

const { filters, collectedRuneIds, pulsedSlug = '' } = defineProps({
  filters: { type: Object, required: true },
  collectedRuneIds: { type: Object, required: true },
  pulsedSlug: { type: String, default: '' },
})

defineEmits(['go-home', 'jump-slug', 'toggle-collected', 'inspect-rune', 'filter-runewords-by-rune'])

const { t, isZH, langKey } = useI18n()

const tierTiles = [
  { value: 'all', labelKey: 'runes.tier.all' },
  { value: 'low', labelKey: 'runes.tier.low' },
  { value: 'mid', labelKey: 'runes.tier.mid' },
  { value: 'high', labelKey: 'runes.tier.high' },
]

function runeSlug(r) {
  return makeSlug('rune', r.name)
}

function legacyName(r) {
  const tr = aliasByEnglishName.get(r.name.toLowerCase())
  return tr?.changed ? tr.legacyTW : ''
}

const runewordCountMap = computed(() => {
  const map = {}
  for (const r of runes) map[r.name] = 0
  for (const rw of runewords) {
    for (const rn of new Set(rw.runes)) {
      if (map[rn] != null) map[rn] += 1
    }
  }
  return map
})

const filteredRunes = computed(() => {
  const q = filters.runeQ.trim().toLowerCase()
  return runes.filter((r) => {
    if (filters.runeTier !== 'all' && r.tier !== filters.runeTier) return false
    if (filters.runeUncollected && collectedRuneIds.has(r.id)) return false
    if (!q) return true
    const tr = aliasByEnglishName.get(r.name.toLowerCase())
    const legacy = tr ? `${tr.legacyTW} ${(tr.aliases || []).join(' ')}`.toLowerCase() : ''
    return (
      String(r.id) === q ||
      `#${r.id}` === q ||
      `${r.id}#` === q ||
      r.name.toLowerCase().includes(q) ||
      r.nameTW.includes(q) ||
      legacy.includes(q) ||
      r.weapon.zh.toLowerCase().includes(q) ||
      r.weapon.en.toLowerCase().includes(q) ||
      r.armor.zh.toLowerCase().includes(q) ||
      r.armor.en.toLowerCase().includes(q) ||
      r.shield.zh.toLowerCase().includes(q) ||
      r.shield.en.toLowerCase().includes(q)
    )
  })
})

const hasActiveFilters = computed(
  () => filters.runeQ.trim() !== '' || filters.runeTier !== 'all' || filters.runeUncollected,
)

function resetFilters() {
  filters.runeQ = ''
  filters.runeTier = 'all'
  filters.runeUncollected = false
}
</script>

<style scoped>
.rune-well {
  color: var(--semantic-craft);
  cursor: pointer;
}

.rune-well:hover {
  border-color: var(--semantic-craft);
}

.rune-well--high {
  color: var(--semantic-danger);
}

.well-code {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-secondary);
}
</style>
