<template>
  <section class="view-shell" id="bases-top">
    <div class="container">
      <div class="view-topbar">
        <div>
          <h1 class="obs-section-heading">{{ t('bases.title') }}</h1>
          <p class="obs-section-desc">{{ t('bases.desc') }}</p>
        </div>
        <button type="button" class="hub-back-btn" @click="$emit('go-home')">
          ← {{ t('brand.hub') }}
        </button>
      </div>

      <!-- Visual Sub-Category Switcher -->
      <div class="subcat-grid" role="tablist">
        <button
          v-for="cat in baseCategories"
          :key="cat.value"
          type="button"
          class="subcat-tile"
          :class="{ active: filters.baseCat === cat.value }"
          @click="filters.baseCat = cat.value"
        >
          <span class="subcat-icon" aria-hidden="true">{{ cat.glyph }}</span>
          <span>{{ t(cat.labelKey) }}</span>
        </button>
      </div>

      <!-- Multi-Facet Filter Bar -->
      <div class="filter-panel">
        <div class="filter-search-row">
          <div class="filter-input-wrap">
            <svg class="filter-input-icon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              v-model="filters.baseQ"
              type="search"
              class="filter-input"
              :placeholder="t('bases.search')"
              autocomplete="off"
            />
            <button
              v-if="filters.baseQ"
              type="button"
              class="filter-input-clear"
              @click="filters.baseQ = ''"
            >
              ✕
            </button>
          </div>

          <div class="filter-status-bar">
            <span class="filter-count tabular-nums" aria-live="polite">
              {{ t('common.showing', { shown: filteredBases.length, total: baseItems.length }) }}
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
          <span class="filter-group-label">{{ t('bases.maxSockets') }}</span>
          <div class="chip-row">
            <button
              type="button"
              class="obs-chip"
              :class="{ active: filters.baseSockets === 'all' }"
              @click="filters.baseSockets = 'all'"
            >
              {{ t('runewords.socketAll') }}
            </button>
            <button
              v-for="s in [2, 3, 4, 5, 6]"
              :key="s"
              type="button"
              class="obs-chip tabular-nums"
              :class="{ active: filters.baseSockets === s }"
              @click="filters.baseSockets = s"
            >
              ≥ {{ t('runewords.sockets', { count: s }) }}
            </button>
          </div>
        </div>
      </div>

      <!-- Inline Quick-Jump Tag Cloud -->
      <div v-if="filteredBases.length > 0" class="jump-cloud">
        <span class="jump-cloud-label">{{ t('common.jumpIndex') }}</span>
        <button
          v-for="b in filteredBases"
          :key="`jump-${b.id}`"
          type="button"
          class="jump-tag"
          @click="$emit('jump-slug', b.id)"
        >
          {{ isZH ? b.nameTW : b.name }}
        </button>
      </div>

      <!-- 3-Zone Horizontal Data Cards -->
      <div v-if="filteredBases.length > 0" class="card-stack">
        <article
          v-for="b in filteredBases"
          :id="b.id"
          :key="b.id"
          class="entity-card"
          :class="{ 'entity-card--pulsing': pulsedSlug === b.id }"
        >
          <div class="entity-header">
            <div class="entity-title-group">
              <h2 class="entity-title">
                {{ isZH ? b.nameTW : b.name }}
                <span class="entity-canonical">({{ isZH ? b.name : b.nameTW }})</span>
              </h2>
              <span v-if="b.larzukSafe4S" class="scope-badge">{{ t('bases.larzuk4s') }}</span>
              <span v-if="b.legacyTW && b.legacyTW !== b.nameTW" class="legacy-badge">
                {{ t('common.legacy') }}：{{ b.legacyTW }}
              </span>
            </div>

            <div class="entity-actions">
              <CopyAnchorButton :slug="b.id" />
            </div>
          </div>

          <div class="entity-body">
            <!-- Zone 1: Visual Socket Well -->
            <div class="entity-well">
              <div class="socket-pips" aria-hidden="true">
                <span v-for="n in b.maxSockets" :key="n" class="socket-pip"></span>
              </div>
              <span class="well-label tabular-nums">Max {{ b.maxSockets }}S</span>
            </div>

            <!-- Zone 2: Baseline Specs -->
            <div class="entity-specs">
              <div class="spec-kv">
                <span class="spec-key">{{ t('bases.ilvlSockets') }}</span>
                <span class="spec-val stat-range">
                  {{ b.socketsByIlvl[0] }}S / {{ b.socketsByIlvl[1] }}S / {{ b.socketsByIlvl[2] }}S
                </span>
              </div>
              <div class="spec-kv">
                <span class="spec-key">{{ t('bases.req') }}</span>
                <span class="spec-val">
                  Str {{ b.reqStr || 0 }} / Dex {{ b.reqDex || 0 }} (Lv {{ b.reqLevel || 1 }})
                </span>
              </div>
              <div class="spec-kv">
                <span class="spec-key">{{ t('bases.stat') }}</span>
                <span class="spec-val">{{ b.baseStat[langKey] }}</span>
              </div>
              <div class="spec-kv">
                <span class="spec-key">{{ t('bases.recommended') }}</span>
                <div class="token-strip">
                  <button
                    v-for="rwName in b.recommendedRunewords"
                    :key="rwName"
                    type="button"
                    class="crosslink-chip"
                    @click="$emit('jump-runeword', rwName)"
                  >
                    {{ rwName }} →
                  </button>
                </div>
              </div>
            </div>

            <!-- Zone 3: Structured Modifiers / Crafting & Socketing Notes -->
            <div class="entity-mods">
              <StatLine
                v-for="(line, idx) in b.props[langKey]"
                :key="idx"
                :text="line"
              />
            </div>
          </div>

          <div class="entity-footer">
            <div class="footer-meta">
              <span>Tier: {{ b.tier.toUpperCase() }}</span>
              <span>·</span>
              <span>qlvl {{ b.qlvl }}</span>
            </div>

            <button
              type="button"
              class="footer-bridge-btn"
              @click="$emit('filter-runewords-by-base', b)"
            >
              {{ t('bases.bridgeRw') }}
            </button>
          </div>
        </article>
      </div>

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
import { baseItems } from '../data/baseItems.js'
import { useI18n } from '../composables/useI18n.js'
import StatLine from './StatLine.vue'
import CopyAnchorButton from './CopyAnchorButton.vue'

const { filters, pulsedSlug = '' } = defineProps({
  filters: { type: Object, required: true },
  pulsedSlug: { type: String, default: '' },
})

defineEmits(['go-home', 'jump-slug', 'jump-runeword', 'filter-runewords-by-base'])

const { t, isZH, langKey } = useI18n()

const baseCategories = [
  { value: 'all', labelKey: 'bases.cat.all', glyph: '⊞' },
  { value: 'melee', labelKey: 'bases.cat.melee', glyph: '⚔' },
  { value: 'polearm', labelKey: 'bases.cat.polearm', glyph: '🔱' },
  { value: 'missile-dagger', labelKey: 'bases.cat.missile-dagger', glyph: '🏹' },
  { value: 'armor', labelKey: 'bases.cat.armor', glyph: '🛡' },
  { value: 'shield', labelKey: 'bases.cat.shield', glyph: '❖' },
  { value: 'helm-grimoire', labelKey: 'bases.cat.helm-grimoire', glyph: '📖' },
]

const filteredBases = computed(() => {
  const q = filters.baseQ.trim().toLowerCase()
  return baseItems.filter((b) => {
    if (filters.baseCat !== 'all' && b.category !== filters.baseCat) return false
    if (filters.baseSockets !== 'all' && b.maxSockets < filters.baseSockets) return false
    if (!q) return true
    return (
      b.name.toLowerCase().includes(q) ||
      b.nameTW.includes(q) ||
      b.legacyTW.toLowerCase().includes(q) ||
      b.recommendedRunewords.some((rw) => rw.toLowerCase().includes(q)) ||
      b.props.zh.some((p) => p.toLowerCase().includes(q)) ||
      b.props.en.some((p) => p.toLowerCase().includes(q))
    )
  })
})

const hasActiveFilters = computed(
  () => filters.baseQ.trim() !== '' || filters.baseCat !== 'all' || filters.baseSockets !== 'all',
)

function resetFilters() {
  filters.baseQ = ''
  filters.baseCat = 'all'
  filters.baseSockets = 'all'
}
</script>

<style scoped>
.socket-pips {
  display: grid;
  grid-template-columns: repeat(2, 11px);
  gap: 4px;
  justify-content: center;
}

.socket-pip {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: #181818;
  border: 1.5px solid var(--semantic-attribute);
}

.well-label {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-secondary);
}
</style>
