<template>
  <section class="view-shell" id="runewords-top">
    <div class="container">
      <div class="view-topbar">
        <div>
          <h1 class="obs-section-heading">{{ t('runewords.title') }}</h1>
          <p class="obs-section-desc">{{ t('runewords.desc') }}</p>
        </div>

        <!-- Diablo2.io Style Layout Switcher: Authentic Tooltip Plates vs Compact Ledger -->
        <div class="view-mode-switch" role="group" aria-label="View mode">
          <button
            type="button"
            class="view-mode-btn"
            :class="{ active: viewMode === 'grid' }"
            @click="setViewMode('grid')"
          >
            <D2Icon name="grid" :size="14" />
            <span>{{ t('common.viewGrid') }}</span>
          </button>
          <button
            type="button"
            class="view-mode-btn"
            :class="{ active: viewMode === 'table' }"
            @click="setViewMode('table')"
          >
            <D2Icon name="table" :size="14" />
            <span>{{ t('common.viewTable') }}</span>
          </button>
        </div>
      </div>

      <!-- Horadric Slot Category Bar (Zero Emojis) -->
      <div class="subcat-grid" role="tablist">
        <button
          v-for="cat in categoryTiles"
          :key="cat.value"
          type="button"
          class="subcat-tile"
          :class="{ active: filters.rwCat === cat.value }"
          @click="filters.rwCat = cat.value"
        >
          <D2Icon :name="cat.icon" :size="15" />
          <span>{{ t(cat.labelKey) }}</span>
        </button>
      </div>

      <!-- Combinatorial Filter Bar -->
      <div class="filter-panel">
        <div class="filter-search-row">
          <div class="filter-input-wrap">
            <D2Icon name="search" :size="15" class="filter-input-icon" />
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
              v-if="ownedRunes.size > 0"
              type="button"
              class="obs-chip obs-chip--craftable"
              :class="{ active: filters.rwOnlyCraftable }"
              @click="filters.rwOnlyCraftable = !filters.rwOnlyCraftable"
            >
              {{ t('stash.onlyCraftable') }}
            </button>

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

        <!-- Sockets & Patch Filter Row -->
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

        <!-- Rune Constraint Row -->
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

      <!-- Quick-Jump Scroll Index -->
      <div v-if="filteredRunewords.length > 0" class="jump-cloud">
        <span class="jump-cloud-label">{{ t('common.jumpIndex') }}</span>
        <button
          v-for="rw in filteredRunewords"
          :key="`jump-${rw.id}`"
          type="button"
          class="jump-tag"
          @mouseenter="showRunewordTooltip($event, rw)"
          @mousemove="moveTooltip($event)"
          @mouseleave="hideTooltip"
          @click="$emit('jump-slug', rwSlug(rw))"
        >
          {{ isZH ? rw.nameTW : rw.name }}
        </button>
      </div>

      <!-- MODE A: AUTHENTIC DIABLO II IN-GAME ITEM TOOLTIP PLATES -->
      <div v-if="filteredRunewords.length > 0 && viewMode === 'grid'" class="d2-plate-grid">
        <article
          v-for="rw in filteredRunewords"
          :id="rwSlug(rw)"
          :key="rw.id"
          class="d2-item-plate"
          :class="{
            'd2-item-plate--pulsing': pulsedSlug === rwSlug(rw),
            'd2-item-plate--collected': collectedRunewordIds.has(rw.id),
            'd2-item-plate--craftable': isCraftable(rw),
          }"
        >
          <!-- Top Utility Strip -->
          <div class="d2-plate-toolbar">
            <div class="d2-plate-badges">
              <span v-if="rw.patch" class="scope-badge tabular-nums">{{ rw.patch }}</span>
              <span v-if="isCraftable(rw)" class="craftable-badge">{{ t('stash.onlyCraftable') }}</span>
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

          <!-- Centered Authentic D2R Item Header -->
          <div class="d2-plate-head">
            <h2 class="d2-item-name">
              {{ isZH ? rw.nameTW : rw.name }}
            </h2>
            <span class="d2-item-en">{{ isZH ? rw.name : rw.nameTW }}</span>

            <div class="d2-item-basetype">
              {{ t('runewords.sockets', { count: rw.sockets }) }} · {{ rw.itemTypes[langKey].join(' / ') }}
            </div>

            <!-- Iconic Single-Quoted Rune Chant ('JahIthBer') -->
            <div class="d2-rune-chant">'{{ rw.runes.join('') }}'</div>

            <div class="d2-req-line tabular-nums">
              {{ t('common.level') }}: {{ rw.level }}
            </div>

            <!-- Interactive Socketed Rune Stones in Exact Order -->
            <div class="rw-socket-chain">
              <template v-for="(rn, idx) in rw.runes" :key="`${rw.id}-${rn}-${idx}`">
                <span v-if="idx > 0" class="socket-arrow" aria-hidden="true">›</span>
                <button
                  type="button"
                  class="rw-rune-socket"
                  :class="{ 'rw-rune-socket--owned': ownedRunes.has(rn) }"
                  @mouseenter="showRuneTooltip($event, rn)"
                  @mousemove="moveTooltip($event)"
                  @mouseleave="hideTooltip"
                  @click="$emit('inspect-rune', rn)"
                >
                  <RuneStoneIcon
                    :rune-id="runeIdOf(rn)"
                    :owned="ownedRunes.has(rn)"
                    :size="22"
                  />
                  <span class="rw-rune-text">
                    <span class="rw-rune-primary">{{ isZH ? runeTW(rn) : rn }}</span>
                    <span class="rw-rune-code tabular-nums">#{{ runeNum(rn) }}</span>
                  </span>
                </button>
              </template>
            </div>
          </div>

          <!-- Centered Magic Blue Modifiers -->
          <div class="d2-plate-mods">
            <StatLine
              v-for="(prop, pIdx) in rw.properties[langKey]"
              :key="pIdx"
              :text="prop"
            />
          </div>

          <!-- Plate Footer -->
          <div class="d2-plate-foot">
            <span class="tabular-nums">Max: {{ maxRuneLabel(rw) }}</span>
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

      <!-- MODE B: COMPACT HORADRIC LEDGER TABLE (High-Density Second-Monitor Scan) -->
      <div v-else-if="filteredRunewords.length > 0 && viewMode === 'table'" class="obs-table-wrap">
        <table class="obs-table tabular-nums">
          <thead>
            <tr>
              <th>{{ t('nav.runewords') }}</th>
              <th>{{ t('runewords.bases') }}</th>
              <th>{{ t('runewords.sequence') }}</th>
              <th>Lv</th>
              <th>Core Affixes</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="rw in filteredRunewords"
              :id="rwSlug(rw)"
              :key="rw.id"
              :class="{
                'obs-row--diff': isCraftable(rw),
                'entity-card--pulsing': pulsedSlug === rwSlug(rw),
              }"
            >
              <td
                class="ledger-rw-cell"
                @mouseenter="showRunewordTooltip($event, rw)"
                @mousemove="moveTooltip($event)"
                @mouseleave="hideTooltip"
              >
                <div class="ledger-rw-title">
                  {{ isZH ? rw.nameTW : rw.name }}
                  <span class="ledger-rw-en">({{ isZH ? rw.name : rw.nameTW }})</span>
                </div>
                <div class="ledger-rw-tags">
                  <span v-if="rw.patch" class="scope-badge">{{ rw.patch }}</span>
                  <span v-if="legacyName(rw)" class="legacy-badge">{{ legacyName(rw) }}</span>
                </div>
              </td>
              <td>
                <button
                  type="button"
                  class="ledger-base-btn"
                  @click="$emit('browse-bases', rw.sockets)"
                >
                  <strong>{{ rw.sockets }}S</strong> · {{ rw.itemTypes[langKey].join(' / ') }}
                </button>
              </td>
              <td>
                <div class="token-strip">
                  <button
                    v-for="(rn, idx) in rw.runes"
                    :key="`tbl-${rw.id}-${rn}-${idx}`"
                    type="button"
                    class="rune-badge-btn"
                    :class="{ 'rune-badge-btn--owned': ownedRunes.has(rn) }"
                    @mouseenter="showRuneTooltip($event, rn)"
                    @mousemove="moveTooltip($event)"
                    @mouseleave="hideTooltip"
                    @click="$emit('inspect-rune', rn)"
                  >
                    <span>{{ isZH ? runeTW(rn) : rn }}</span>
                    <span class="rune-badge-idx">#{{ runeNum(rn) }}</span>
                  </button>
                </div>
              </td>
              <td class="ledger-lv">Lv {{ rw.level }}</td>
              <td class="ledger-mods">
                <span>{{ rw.properties[langKey].slice(0, 3).join(' · ') }}</span>
              </td>
              <td>
                <CopyAnchorButton :slug="rwSlug(rw)" />
              </td>
            </tr>
          </tbody>
        </table>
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
import { ref, computed } from 'vue'
import { runes } from '../data/runes.js'
import { runewords } from '../data/runewords.js'
import { aliasByEnglishName } from '../data/translations.js'
import { makeSlug } from '../utils/formatters.js'
import { useI18n } from '../composables/useI18n.js'
import { useGameTooltip } from '../composables/useGameTooltip.js'
import StatLine from './StatLine.vue'
import CopyAnchorButton from './CopyAnchorButton.vue'
import RuneStoneIcon from './RuneStoneIcon.vue'
import D2Icon from './D2Icon.vue'

const {
  filters,
  collectedRunewordIds,
  ownedRunes,
  pulsedSlug = '',
} = defineProps({
  filters: { type: Object, required: true },
  collectedRunewordIds: { type: Object, required: true },
  ownedRunes: { type: Object, required: true },
  pulsedSlug: { type: String, default: '' },
})

defineEmits(['jump-slug', 'toggle-collected', 'inspect-rune', 'browse-bases'])

const { t, isZH, langKey } = useI18n()
const { showRuneTooltip, showRunewordTooltip, moveTooltip, hideTooltip } = useGameTooltip()

const RW_VIEW_KEY = 'd2r-rw-view-mode'
const viewMode = ref(readViewMode())

function readViewMode() {
  try {
    return window.localStorage.getItem(RW_VIEW_KEY) === 'table' ? 'table' : 'grid'
  } catch {
    return 'grid'
  }
}

function setViewMode(mode) {
  viewMode.value = mode
  try {
    window.localStorage.setItem(RW_VIEW_KEY, mode)
  } catch {
    // ignore
  }
}

const runeByName = new Map(runes.map((r) => [r.name, r]))

const categoryTiles = [
  { value: 'all', labelKey: 'runewords.cat.all', icon: 'all' },
  { value: 'weapon', labelKey: 'runewords.cat.weapon', icon: 'weapon' },
  { value: 'armor', labelKey: 'runewords.cat.armor', icon: 'armor' },
  { value: 'helm', labelKey: 'runewords.cat.helm', icon: 'helm' },
  { value: 'shield', labelKey: 'runewords.cat.shield', icon: 'shield' },
]

function rwSlug(rw) {
  return makeSlug('rw', rw.name)
}

function runeTW(name) {
  return runeByName.get(name)?.nameTW ?? name
}

function runeIdOf(name) {
  return runeByName.get(name)?.id ?? 1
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

function isCraftable(rw) {
  return ownedRunes.size > 0 && rw.runes.every((rn) => ownedRunes.has(rn))
}

const filteredRunewords = computed(() => {
  const q = filters.rwQ.trim().toLowerCase()
  const targetRuneObj = filters.rwRune !== 'all' ? runeByName.get(filters.rwRune) : null

  return runewords.filter((rw) => {
    if (filters.rwSockets !== 'all' && rw.sockets !== filters.rwSockets) return false
    if (filters.rwCat !== 'all' && !rw.categories.includes(filters.rwCat)) return false
    if (filters.rwPatch !== 'all' && rw.patch !== filters.rwPatch) return false
    if (filters.rwUncollected && collectedRunewordIds.has(rw.id)) return false
    if (filters.rwOnlyCraftable && !isCraftable(rw)) return false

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
    const chant = rw.runes.join('').toLowerCase()

    return (
      rw.name.toLowerCase().includes(q) ||
      rw.nameTW.includes(q) ||
      chant.includes(q) ||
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
    filters.rwUncollected ||
    filters.rwOnlyCraftable,
)

function resetFilters() {
  filters.rwQ = ''
  filters.rwCat = 'all'
  filters.rwSockets = 'all'
  filters.rwPatch = 'all'
  filters.rwRune = 'all'
  filters.rwMode = 'contains'
  filters.rwUncollected = false
  filters.rwOnlyCraftable = false
}
</script>

<style scoped>
.rune-select {
  height: 30px;
  max-width: 100%;
  padding: 0 8px;
  font-size: 12px;
  background: var(--bg-abyss);
  color: var(--text-primary);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  outline: none;
}

.rune-select:focus {
  border-color: var(--d2-unique);
}

.rw-socket-chain {
  margin-top: 7px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 3px;
}

.socket-arrow {
  font-size: 12px;
  color: var(--text-muted);
  user-select: none;
}

.rw-rune-socket {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 6px 3px 4px;
  background: #0d0a08;
  border: 1px solid var(--border-strong);
  border-radius: 2px;
  transition: border-color var(--transition-fast), background-color var(--transition-fast);
}

.rw-rune-socket:hover {
  border-color: var(--d2-craft);
  background: #1b140d;
}

.rw-rune-socket--owned {
  border-color: rgba(40, 217, 62, 0.6);
  background: rgba(24, 48, 24, 0.25);
}

.rw-rune-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  line-height: 1.05;
}

.rw-rune-primary {
  font-size: 11px;
  font-weight: 700;
  color: var(--d2-craft);
}

.rw-rune-code {
  font-size: 9.5px;
  color: var(--text-muted);
}

/* Ledger Table Styles */
.ledger-rw-cell {
  cursor: default;
  min-width: 170px;
}

.ledger-rw-title {
  font-family: var(--font-serif);
  font-size: 14px;
  font-weight: 700;
  color: var(--d2-unique);
}

.ledger-rw-en {
  font-family: var(--font-display);
  font-size: 11.5px;
  font-weight: 600;
  color: var(--text-secondary);
  margin-left: 3px;
}

.ledger-rw-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 3px;
}

.ledger-base-btn {
  font-size: 12.5px;
  color: var(--d2-socket);
  text-align: left;
}

.ledger-base-btn strong {
  color: var(--text-primary);
}

.ledger-base-btn:hover {
  color: var(--d2-unique-bright);
  text-decoration: underline;
}

.ledger-lv {
  white-space: nowrap;
  color: var(--text-secondary);
}

.ledger-mods {
  font-size: 12px;
  color: var(--d2-magic);
  min-width: 240px;
}
</style>
