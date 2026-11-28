<template>
  <section class="view-shell" id="runewords-top">
    <div class="container">
      <div class="view-topbar">
        <div>
          <h1 class="obs-section-heading">{{ t('runewords.title') }}</h1>
          <p class="obs-section-desc">{{ t('runewords.desc') }}</p>
        </div>
        <button type="button" class="hub-back-btn" @click="$emit('go-home')">
          ← {{ t('brand.hub') }}
        </button>
      </div>

      <!-- Visual Sub-Category Switcher (SKILL Section 4.C) -->
      <div class="subcat-grid" role="tablist">
        <button
          v-for="cat in categoryTiles"
          :key="cat.value"
          type="button"
          class="subcat-tile"
          :class="{ active: filters.rwCat === cat.value }"
          @click="filters.rwCat = cat.value"
        >
          <span class="subcat-icon" aria-hidden="true">{{ cat.glyph }}</span>
          <span>{{ t(cat.labelKey) }}</span>
        </button>
      </div>

      <!-- Multi-Facet Combinatorial Filter Bar + Constraint Mode Switcher (SKILL Section 4.E) -->
      <div class="filter-panel">
        <div class="filter-search-row">
          <div class="filter-input-wrap">
            <svg class="filter-input-icon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              v-model="filters.rwQ"
              type="search"
              class="filter-input"
              :placeholder="t('runewords.search')"
              autocomplete="off"
            />
            <button
              v-if="filters.rwQ"
              type="button"
              class="filter-input-clear"
              :aria-label="t('common.clear')"
              @click="filters.rwQ = ''"
            >
              ✕
            </button>
          </div>

          <div class="filter-status-bar">
            <button
              type="button"
              class="obs-chip"
              :class="{ active: filters.rwUncollected }"
              @click="filters.rwUncollected = !filters.rwUncollected"
            >
              {{ t('chronicle.onlyUncollected') }}
            </button>

            <span class="filter-count tabular-nums" aria-live="polite">
              {{ t('common.showing', { shown: filteredRunewords.length, total: runewords.length }) }}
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

        <!-- Stackable Chip Group 1: Sockets & Patch Scope -->
        <div class="filter-group-row">
          <div class="chip-row">
            <button
              type="button"
              class="obs-chip"
              :class="{ active: filters.rwSockets === 'all' }"
              @click="filters.rwSockets = 'all'"
            >
              {{ t('runewords.socketAll') }}
            </button>
            <button
              v-for="sock in [2, 3, 4, 5, 6]"
              :key="sock"
              type="button"
              class="obs-chip tabular-nums"
              :class="{ active: filters.rwSockets === sock }"
              @click="filters.rwSockets = sock"
            >
              {{ t('runewords.sockets', { count: sock }) }}
            </button>
          </div>

          <div class="chip-row">
            <button
              type="button"
              class="obs-chip"
              :class="{ active: filters.rwPatch === 'all' }"
              @click="filters.rwPatch = 'all'"
            >
              {{ t('runewords.patchAll') }}
            </button>
            <button
              v-for="p in ['RotW', '3.4', '2.6', '2.4']"
              :key="p"
              type="button"
              class="obs-chip tabular-nums"
              :class="{ active: filters.rwPatch === p }"
              @click="filters.rwPatch = p"
            >
              {{ p }}
            </button>
          </div>
        </div>

        <!-- Stackable Chip Group 2: Rune Selector + Constraint Mode Switcher (Exact Contains vs Up to Max Rune) -->
        <div class="filter-group-row">
          <span class="filter-group-label">{{ t('runewords.runeFilterLabel') }}</span>

          <div class="chip-row">
            <button
              type="button"
              class="obs-chip obs-chip--mode"
              :class="{ active: filters.rwMode === 'contains' }"
              @click="filters.rwMode = 'contains'"
            >
              {{ t('runewords.modeContains') }}
            </button>
            <button
              type="button"
              class="obs-chip obs-chip--mode"
              :class="{ active: filters.rwMode === 'max' }"
              @click="filters.rwMode = 'max'"
            >
              {{ t('runewords.modeMax') }}
            </button>
          </div>

          <select v-model="filters.rwRune" class="rune-select tabular-nums" :aria-label="t('runewords.runeFilterLabel')">
            <option value="all">{{ t('runewords.runeAny') }}</option>
            <option v-for="r in runes" :key="r.id" :value="r.name">
              #{{ String(r.id).padStart(2, '0') }} {{ isZH ? `${r.nameTW} (${r.name})` : r.name }}
            </option>
          </select>
        </div>
      </div>

      <!-- Inline Quick-Jump Tag Cloud -->
      <div v-if="filteredRunewords.length > 0" class="jump-cloud">
        <span class="jump-cloud-label">{{ t('common.jumpIndex') }}</span>
        <button
          v-for="rw in filteredRunewords"
          :key="`jump-${rw.id}`"
          type="button"
          class="jump-tag"
          @click="$emit('jump-slug', rwSlug(rw))"
        >
          {{ isZH ? rw.nameTW : rw.name }}
        </button>
      </div>

      <!-- 3-Zone Horizontal Data Cards (Zero Collapsed Accordions!) -->
      <div v-if="filteredRunewords.length > 0" class="card-stack">
        <article
          v-for="rw in filteredRunewords"
          :id="rwSlug(rw)"
          :key="rw.id"
          class="entity-card"
          :class="{
            'entity-card--pulsing': pulsedSlug === rwSlug(rw),
            'entity-card--collected': collectedRunewordIds.has(rw.id),
          }"
        >
          <!-- 1. Header Strip -->
          <div class="entity-header">
            <div class="entity-title-group">
              <h2 class="entity-title">
                {{ isZH ? rw.nameTW : rw.name }}
                <span class="entity-canonical">({{ isZH ? rw.name : rw.nameTW }})</span>
              </h2>
              <span v-if="rw.patch" class="scope-badge tabular-nums">{{ rw.patch }}</span>
              <span v-if="legacyName(rw)" class="legacy-badge">
                {{ t('common.legacy') }}：{{ legacyName(rw) }}
              </span>
            </div>

            <div class="entity-actions">
              <button
                type="button"
                class="collect-toggle-btn"
                :class="{ active: collectedRunewordIds.has(rw.id) }"
                @click="$emit('toggle-collected', rw.id)"
              >
                {{ collectedRunewordIds.has(rw.id) ? t('chronicle.collected') : t('chronicle.mark') }}
              </button>
              <CopyAnchorButton :slug="rwSlug(rw)" />
            </div>
          </div>

          <!-- 2. 3-Zone Card Body -->
          <div class="entity-body">
            <!-- Zone 1: Visual Socket Well -->
            <div class="entity-well">
              <div class="socket-pips" aria-hidden="true">
                <span v-for="n in rw.sockets" :key="n" class="socket-pip"></span>
              </div>
              <span class="well-socket-label tabular-nums">{{ t('runewords.sockets', { count: rw.sockets }) }}</span>
            </div>

            <!-- Zone 2: Baseline Specs -->
            <div class="entity-specs">
              <div class="spec-kv">
                <span class="spec-key">{{ t('runewords.bases') }}</span>
                <span class="spec-val">{{ rw.itemTypes[langKey].join(' · ') }}</span>
              </div>
              <div class="spec-kv">
                <span class="spec-key">{{ t('common.level') }}</span>
                <span class="spec-val">Lv {{ rw.level }}</span>
              </div>
              <div class="spec-kv">
                <span class="spec-key">{{ t('runewords.sequence') }}</span>
                <div class="token-strip">
                  <template v-for="(rn, idx) in rw.runes" :key="`${rw.id}-${rn}-${idx}`">
                    <button
                      type="button"
                      class="rune-badge-btn"
                      @click="$emit('inspect-rune', rn)"
                    >
                      <span>{{ isZH ? runeTW(rn) : rn }}</span>
                      <span v-if="isZH">{{ rn }}</span>
                      <span class="rune-badge-idx">#{{ runeNum(rn) }}</span>
                    </button>
                  </template>
                </div>
              </div>
            </div>

            <!-- Zone 3: Structured Modifiers -->
            <div class="entity-mods">
              <StatLine
                v-for="(prop, pIdx) in rw.properties[langKey]"
                :key="pIdx"
                :text="prop"
              />
            </div>
          </div>

          <!-- 3. Card Footer Bar -->
          <div class="entity-footer">
            <div class="footer-meta">
              <span>RW #{{ String(rw.id).padStart(3, '0') }}</span>
              <span>·</span>
              <span>{{ rw.sockets }}S</span>
              <span>·</span>
              <span>Max Rune: {{ maxRuneLabel(rw) }}</span>
            </div>

            <button
              type="button"
              class="footer-bridge-btn tabular-nums"
              @click="$emit('browse-bases', rw.sockets)"
            >
              {{ t('runewords.bridgeBases', { sockets: rw.sockets }) }}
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

const { filters, collectedRunewordIds, pulsedSlug = '' } = defineProps({
  filters: { type: Object, required: true },
  collectedRunewordIds: { type: Object, required: true },
  pulsedSlug: { type: String, default: '' },
})

defineEmits(['go-home', 'jump-slug', 'toggle-collected', 'inspect-rune', 'browse-bases'])

const { t, isZH, langKey } = useI18n()

const runeByName = new Map(runes.map((r) => [r.name, r]))

const categoryTiles = [
  { value: 'all', labelKey: 'runewords.cat.all', glyph: '⊞' },
  { value: 'weapon', labelKey: 'runewords.cat.weapon', glyph: '⚔' },
  { value: 'armor', labelKey: 'runewords.cat.armor', glyph: '🛡' },
  { value: 'helm', labelKey: 'runewords.cat.helm', glyph: '👑' },
  { value: 'shield', labelKey: 'runewords.cat.shield', glyph: '❖' },
]

function rwSlug(rw) {
  return makeSlug('rw', rw.name)
}

function runeTW(name) {
  return runeByName.get(name)?.nameTW ?? name
}

function runeNum(name) {
  const id = runeByName.get(name)?.id
  return id ? String(id).padStart(2, '0') : ''
}

function maxRuneId(rw) {
  return Math.max(...rw.runes.map((rn) => runeByName.get(rn)?.id ?? 0))
}

function maxRuneLabel(rw) {
  const topId = maxRuneId(rw)
  const r = runes.find((x) => x.id === topId)
  return r ? `${r.name} (#${String(r.id).padStart(2, '0')})` : ''
}

function legacyName(rw) {
  const tr = aliasByEnglishName.get(rw.name.toLowerCase())
  return tr?.changed ? tr.legacyTW : ''
}

const filteredRunewords = computed(() => {
  const q = filters.rwQ.trim().toLowerCase()
  const targetRuneObj = filters.rwRune !== 'all' ? runeByName.get(filters.rwRune) : null

  return runewords.filter((rw) => {
    if (filters.rwSockets !== 'all' && rw.sockets !== filters.rwSockets) return false
    if (filters.rwCat !== 'all' && !rw.categories.includes(filters.rwCat)) return false
    if (filters.rwPatch !== 'all' && rw.patch !== filters.rwPatch) return false
    if (filters.rwUncollected && collectedRunewordIds.has(rw.id)) return false

    if (targetRuneObj) {
      if (filters.rwMode === 'max') {
        if (maxRuneId(rw) > targetRuneObj.id) return false
      } else if (!rw.runes.includes(targetRuneObj.name)) {
        return false
      }
    }

    if (!q) return true
    const tr = aliasByEnglishName.get(rw.name.toLowerCase())
    const legacy = tr ? `${tr.legacyTW} ${(tr.aliases || []).join(' ')}`.toLowerCase() : ''

    return (
      rw.name.toLowerCase().includes(q) ||
      rw.nameTW.includes(q) ||
      legacy.includes(q) ||
      rw.runes.some((r) => r.toLowerCase().includes(q) || runeTW(r).includes(q)) ||
      rw.itemTypes.zh.some((tp) => tp.toLowerCase().includes(q)) ||
      rw.itemTypes.en.some((tp) => tp.toLowerCase().includes(q)) ||
      rw.properties.zh.some((p) => p.toLowerCase().includes(q)) ||
      rw.properties.en.some((p) => p.toLowerCase().includes(q))
    )
  })
})

const hasActiveFilters = computed(
  () =>
    filters.rwQ.trim() !== '' ||
    filters.rwCat !== 'all' ||
    filters.rwSockets !== 'all' ||
    filters.rwPatch !== 'all' ||
    filters.rwRune !== 'all' ||
    filters.rwUncollected,
)

function resetFilters() {
  filters.rwQ = ''
  filters.rwCat = 'all'
  filters.rwSockets = 'all'
  filters.rwPatch = 'all'
  filters.rwRune = 'all'
  filters.rwMode = 'contains'
  filters.rwUncollected = false
}
</script>

<style scoped>
.rune-select {
  height: 30px;
  max-width: 100%;
  padding: 0 8px;
  font-size: 12px;
  background: var(--bg-media-well);
  color: var(--text-primary);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  outline: none;
}

.rune-select:focus {
  border-color: var(--border-active);
}

.socket-pips {
  display: grid;
  grid-template-columns: repeat(2, 12px);
  gap: 5px;
  justify-content: center;
}

.socket-pip {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #1a1a1a;
  border: 1.5px solid var(--semantic-highlight);
}

.well-socket-label {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-secondary);
  margin-top: 2px;
}
</style>
