<template>
  <section class="view-shell" id="runes-top">
    <div class="container">
      <div class="view-topbar">
        <div>
          <h1 class="obs-section-heading">{{ t('runes.title') }}</h1>
          <p class="obs-section-desc">{{ t('runes.desc') }}</p>
        </div>

        <div class="view-mode-switch" role="group" aria-label="View mode">
          <button
            type="button"
            class="view-mode-btn"
            :class="{ active: viewMode === 'grid' }"
            @click="viewMode = 'grid'"
          >
            <D2Icon name="grid" :size="14" />
            <span>{{ t('common.viewGrid') }}</span>
          </button>
          <button
            type="button"
            class="view-mode-btn"
            :class="{ active: viewMode === 'table' }"
            @click="viewMode = 'table'"
          >
            <D2Icon name="table" :size="14" />
            <span>{{ t('common.viewTable') }}</span>
          </button>
        </div>
      </div>

      <!-- Tier Switcher -->
      <div class="subcat-grid" role="tablist">
        <button
          v-for="tier in tierTiles"
          :key="tier.value"
          type="button"
          class="subcat-tile"
          :class="{ active: filters.runeTier === tier.value }"
          @click="filters.runeTier = tier.value"
        >
          <RuneStoneIcon :rune-id="tier.sampleRune" :size="18" />
          <span>{{ t(tier.labelKey) }}</span>
        </button>
      </div>

      <!-- Filter Bar -->
      <div class="filter-panel">
        <div class="filter-search-row">
          <div class="filter-input-wrap">
            <D2Icon name="search" :size="15" class="filter-input-icon" />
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

      <!-- Quick-Jump Scroll Cloud -->
      <div v-if="filteredRunes.length > 0" class="jump-cloud">
        <span class="jump-cloud-label">{{ t('common.jumpIndex') }}</span>
        <button
          v-for="r in filteredRunes"
          :key="`jump-${r.id}`"
          type="button"
          class="jump-tag tabular-nums"
          @mouseenter="showRuneTooltip($event, r)"
          @mousemove="moveTooltip($event)"
          @mouseleave="hideTooltip"
          @click="$emit('jump-slug', runeSlug(r))"
        >
          #{{ String(r.id).padStart(2, '0') }} {{ isZH ? r.nameTW : r.name }}
        </button>
      </div>

      <!-- MODE A: RUNE STONE TABLET PLATES (3-Col Responsive Grid) -->
      <div v-if="filteredRunes.length > 0 && viewMode === 'grid'" class="d2-plate-grid">
        <article
          v-for="r in filteredRunes"
          :id="runeSlug(r)"
          :key="r.id"
          class="d2-item-plate"
          :class="{
            'd2-item-plate--pulsing': pulsedSlug === runeSlug(r),
            'd2-item-plate--collected': collectedRuneIds.has(r.id),
            'd2-item-plate--craftable': ownedRunes.has(r.name),
          }"
        >
          <!-- Top Utility Bar -->
          <div class="d2-plate-toolbar">
            <div class="d2-plate-badges">
              <span class="rune-idx-seal tabular-nums">#{{ String(r.id).padStart(2, '0') }}</span>
              <span v-if="r.tier === 'high'" class="scope-badge">High Rune</span>
              <span v-if="legacyName(r)" class="legacy-badge">{{ t('common.legacy') }}：{{ legacyName(r) }}</span>
            </div>

            <div class="entity-actions">
              <button
                type="button"
                class="stash-toggle-btn"
                :class="{ active: ownedRunes.has(r.name) }"
                @click="$emit('toggle-owned-rune', r.name)"
              >
                {{ ownedRunes.has(r.name) ? t('stash.owned') : t('stash.markOwned') }}
              </button>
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

          <!-- Centered Carved Rune Stone Header -->
          <div class="d2-plate-head">
            <button
              type="button"
              class="rune-pedestal-btn"
              @click="$emit('inspect-rune', r)"
            >
              <RuneStoneIcon :rune-id="r.id" :tier="r.tier" :owned="ownedRunes.has(r.name)" :size="48" />
            </button>

            <h2 class="d2-item-name d2-item-name--craft">
              {{ isZH ? `${r.nameTW}號符文` : `${r.name} Rune` }}
            </h2>
            <span class="d2-item-en">{{ isZH ? `${r.name} Rune` : r.nameTW }}</span>
            <div class="d2-req-line tabular-nums">
              {{ t('common.level') }}: {{ r.level || '—' }}
            </div>
          </div>

          <!-- 3-Slot Socket Modifiers -->
          <div class="d2-plate-mods d2-plate-mods--left rune-slot-mods">
            <div class="rune-slot-block">
              <span class="mod-group-label">{{ t('runes.slot.weapon') }}</span>
              <StatLine :text="r.weapon[langKey]" />
            </div>

            <template v-if="r.armor[langKey] === r.shield[langKey]">
              <div class="rune-slot-block">
                <span class="mod-group-label">{{ t('runes.slot.armor') }} / {{ t('runes.slot.shield') }}</span>
                <StatLine :text="r.armor[langKey]" />
              </div>
            </template>
            <template v-else>
              <div class="rune-slot-block">
                <span class="mod-group-label">{{ t('runes.slot.armor') }}</span>
                <StatLine :text="r.armor[langKey]" />
              </div>
              <div class="rune-slot-block">
                <span class="mod-group-label">{{ t('runes.slot.shield') }}</span>
                <StatLine :text="r.shield[langKey]" />
              </div>
            </template>

            <div class="rune-upgrade-bar tabular-nums">
              <span class="upgrade-key">{{ t('runes.upgrade') }}:</span>
              <span v-if="r.cubeUpgrade" class="upgrade-val">
                {{ r.cubeUpgrade.count }}× {{ r.name }}
                <template v-if="r.cubeUpgrade.gem">
                  + {{ isZH ? r.cubeUpgrade.gemTW : r.cubeUpgrade.gem }}
                </template>
                →
                <button
                  type="button"
                  class="crosslink-chip"
                  @mouseenter="showRuneTooltip($event, r.cubeUpgrade.nextRune)"
                  @mousemove="moveTooltip($event)"
                  @mouseleave="hideTooltip"
                  @click="$emit('jump-slug', makeSlug('rune', r.cubeUpgrade.nextRune))"
                >
                  {{ r.cubeUpgrade.nextRune }}
                </button>
              </span>
              <span v-else class="stat-range">{{ t('runes.maxTier') }}</span>
            </div>
          </div>

          <!-- Footer Bridge -->
          <div class="d2-plate-foot">
            <span class="tabular-nums">Tier: {{ r.tier.toUpperCase() }}</span>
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

      <!-- MODE B: COMPACT 33-RUNE REFERENCE TABLE -->
      <div v-else-if="filteredRunes.length > 0 && viewMode === 'table'" class="obs-table-wrap">
        <table class="obs-table tabular-nums">
          <thead>
            <tr>
              <th>#</th>
              <th>{{ t('nav.runes') }}</th>
              <th>Lv</th>
              <th>{{ t('runes.slot.weapon') }}</th>
              <th>{{ t('runes.slot.armor') }}</th>
              <th>{{ t('runes.slot.shield') }}</th>
              <th>{{ t('runes.upgrade') }}</th>
              <th>{{ t('header.stashBadge') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="r in filteredRunes"
              :id="runeSlug(r)"
              :key="r.id"
              :class="{ 'obs-row--diff': ownedRunes.has(r.name) }"
            >
              <td class="rune-tbl-num">#{{ String(r.id).padStart(2, '0') }}</td>
              <td>
                <button
                  type="button"
                  class="rune-tbl-name"
                  @click="$emit('inspect-rune', r)"
                >
                  <RuneStoneIcon :rune-id="r.id" :tier="r.tier" :owned="ownedRunes.has(r.name)" :size="24" />
                  <span>{{ isZH ? `${r.nameTW} (${r.name})` : `${r.name} (${r.nameTW})` }}</span>
                </button>
              </td>
              <td>{{ r.level || '—' }}</td>
              <td class="rune-tbl-mod">{{ r.weapon[langKey] }}</td>
              <td class="rune-tbl-mod">{{ r.armor[langKey] }}</td>
              <td class="rune-tbl-mod">{{ r.shield[langKey] }}</td>
              <td>
                <template v-if="r.cubeUpgrade">
                  {{ r.cubeUpgrade.count }}× → <strong>{{ r.cubeUpgrade.nextRune }}</strong>
                </template>
                <span v-else>Max</span>
              </td>
              <td>
                <button
                  type="button"
                  class="stash-toggle-btn"
                  :class="{ active: ownedRunes.has(r.name) }"
                  @click="$emit('toggle-owned-rune', r.name)"
                >
                  {{ ownedRunes.has(r.name) ? '✓' : '+' }}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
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
  collectedRuneIds,
  ownedRunes,
  pulsedSlug = '',
} = defineProps({
  filters: { type: Object, required: true },
  collectedRuneIds: { type: Object, required: true },
  ownedRunes: { type: Object, required: true },
  pulsedSlug: { type: String, default: '' },
})

defineEmits([
  'jump-slug',
  'toggle-collected',
  'toggle-owned-rune',
  'inspect-rune',
  'filter-runewords-by-rune',
])

const { t, isZH, langKey } = useI18n()
const { showRuneTooltip, moveTooltip, hideTooltip } = useGameTooltip()
const viewMode = ref('grid')

const tierTiles = [
  { value: 'all', labelKey: 'runes.tier.all', sampleRune: 30 },
  { value: 'low', labelKey: 'runes.tier.low', sampleRune: 7 },
  { value: 'mid', labelKey: 'runes.tier.mid', sampleRune: 22 },
  { value: 'high', labelKey: 'runes.tier.high', sampleRune: 31 },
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
.rune-idx-seal {
  font-family: var(--font-display);
  font-size: 11px;
  font-weight: 700;
  color: var(--d2-craft);
}

.stash-toggle-btn {
  padding: 3px 8px;
  font-size: 11px;
  font-weight: 600;
  color: var(--text-secondary);
  background: #120f0b;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  transition: border-color var(--transition-fast), color var(--transition-fast), background-color var(--transition-fast);
}

.stash-toggle-btn:hover {
  border-color: var(--d2-craft);
  color: var(--d2-craft);
}

.stash-toggle-btn.active {
  color: var(--d2-set);
  border-color: rgba(40, 217, 62, 0.55);
  background: rgba(40, 217, 62, 0.12);
}

.rune-pedestal-btn {
  padding: 4px;
  border-radius: 4px;
  transition: transform var(--transition-fast);
}

.rune-pedestal-btn:hover {
  transform: translateY(-2px);
}

.rune-slot-mods {
  gap: 8px;
}

.rune-slot-block {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.rune-upgrade-bar {
  width: 100%;
  margin-top: auto;
  padding-top: 8px;
  border-top: 1px solid rgba(67, 53, 35, 0.45);
  font-size: 12px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
}

.upgrade-key {
  color: var(--text-secondary);
}

.upgrade-val {
  color: var(--text-primary);
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
}

.rune-tbl-num {
  color: var(--text-muted);
}

.rune-tbl-name {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-family: var(--font-serif);
  font-weight: 700;
  color: var(--d2-craft);
  white-space: nowrap;
}

.rune-tbl-name:hover {
  text-decoration: underline;
}

.rune-tbl-mod {
  color: var(--d2-magic);
  font-size: 12.5px;
}
</style>
