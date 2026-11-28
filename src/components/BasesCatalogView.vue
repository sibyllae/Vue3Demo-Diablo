<template>
  <section class="view-shell" id="bases-top">
    <div class="container">
      <div class="view-topbar">
        <div>
          <h1 class="obs-section-heading">{{ t('bases.title') }}</h1>
          <p class="obs-section-desc">{{ t('bases.desc') }}</p>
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

      <!-- Base Category Bar (Custom Vector Icons — Zero Emojis) -->
      <div class="subcat-grid" role="tablist">
        <button
          v-for="cat in baseCategories"
          :key="cat.value"
          type="button"
          class="subcat-tile"
          :class="{ active: filters.baseCat === cat.value }"
          @click="filters.baseCat = cat.value"
        >
          <D2Icon :name="cat.icon" :size="15" />
          <span>{{ t(cat.labelKey) }}</span>
        </button>
      </div>

      <!-- Filter Panel -->
      <div class="filter-panel">
        <div class="filter-search-row">
          <div class="filter-input-wrap">
            <D2Icon name="search" :size="15" class="filter-input-icon" />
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

      <!-- Quick-Jump Cloud -->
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

      <!-- MODE A: SOCKETED GREY BASE ITEM PLATES -->
      <div v-if="filteredBases.length > 0 && viewMode === 'grid'" class="d2-plate-grid">
        <article
          v-for="b in filteredBases"
          :id="b.id"
          :key="b.id"
          class="d2-item-plate"
          :class="{ 'd2-item-plate--pulsing': pulsedSlug === b.id }"
        >
          <div class="d2-plate-toolbar">
            <div class="d2-plate-badges">
              <span class="tier-tag">{{ b.tier.toUpperCase() }}</span>
              <span v-if="b.larzukSafe4S" class="scope-badge">{{ t('bases.larzuk4s') }}</span>
              <span v-if="b.legacyTW && b.legacyTW !== b.nameTW" class="legacy-badge">
                {{ t('common.legacy') }}：{{ b.legacyTW }}
              </span>
            </div>

            <CopyAnchorButton :slug="b.id" />
          </div>

          <!-- Authentic Socketed Grey Item Header -->
          <div class="d2-plate-head">
            <h2 class="d2-item-name d2-item-name--socket">
              {{ isZH ? b.nameTW : b.name }}
            </h2>
            <span class="d2-item-en">{{ isZH ? b.name : b.nameTW }}</span>

            <!-- Visual D2 Inventory Socket Circles -->
            <div class="base-socket-diagram" aria-hidden="true">
              <span
                v-for="n in b.maxSockets"
                :key="n"
                class="d2-socket-hole"
              ></span>
            </div>

            <div class="d2-req-line tabular-nums">
              {{ b.baseStat[langKey] }}
            </div>
            <div class="d2-item-basetype tabular-nums">
              Str {{ b.reqStr || 0 }} · Dex {{ b.reqDex || 0 }} · Lv {{ b.reqLevel || 1 }} · qlvl {{ b.qlvl }}
            </div>
          </div>

          <div class="d2-plate-mods d2-plate-mods--left base-specs-body">
            <!-- ilvl Socket Cap Breakdown -->
            <div class="ilvl-matrix tabular-nums">
              <div class="ilvl-cell">
                <span class="ilvl-head">ilvl 1–25</span>
                <strong class="ilvl-val">{{ b.socketsByIlvl[0] }}S</strong>
              </div>
              <div class="ilvl-cell">
                <span class="ilvl-head">ilvl 26–40</span>
                <strong class="ilvl-val">{{ b.socketsByIlvl[1] }}S</strong>
              </div>
              <div class="ilvl-cell ilvl-cell--hell">
                <span class="ilvl-head">ilvl 41+ (Larzuk)</span>
                <strong class="ilvl-val">{{ b.socketsByIlvl[2] }}S</strong>
              </div>
            </div>

            <!-- Hoverable Recommended Runeword Chips -->
            <div class="base-rw-row">
              <span class="mod-group-label">{{ t('bases.recommended') }}</span>
              <div class="token-strip">
                <button
                  v-for="rwName in b.recommendedRunewords"
                  :key="rwName"
                  type="button"
                  class="crosslink-chip"
                  @mouseenter="showRunewordTooltip($event, rwName)"
                  @mousemove="moveTooltip($event)"
                  @mouseleave="hideTooltip"
                  @click="$emit('jump-runeword', rwName)"
                >
                  {{ rwName }} →
                </button>
              </div>
            </div>

            <!-- Socketing & Drop Notes -->
            <div class="base-notes-list">
              <StatLine
                v-for="(line, idx) in b.props[langKey]"
                :key="idx"
                :text="line"
              />
            </div>
          </div>

          <div class="d2-plate-foot">
            <span class="tabular-nums">Max {{ b.maxSockets }} Sockets</span>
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

      <!-- MODE B: COMPACT SOCKET LEDGER TABLE -->
      <div v-else-if="filteredBases.length > 0 && viewMode === 'table'" class="obs-table-wrap">
        <table class="obs-table tabular-nums">
          <thead>
            <tr>
              <th>Base Item</th>
              <th>ilvl 1–25 / 26–40 / 41+</th>
              <th>{{ t('bases.stat') }}</th>
              <th>{{ t('bases.req') }}</th>
              <th>{{ t('bases.recommended') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="b in filteredBases"
              :id="b.id"
              :key="b.id"
              :class="{ 'obs-row--diff': b.larzukSafe4S }"
            >
              <td>
                <div class="tbl-base-name">{{ isZH ? `${b.nameTW} (${b.name})` : b.name }}</div>
                <span class="tier-tag">{{ b.tier.toUpperCase() }} · qlvl {{ b.qlvl }}</span>
              </td>
              <td>
                <strong class="stat-range">{{ b.socketsByIlvl[0] }}S / {{ b.socketsByIlvl[1] }}S / {{ b.socketsByIlvl[2] }}S</strong>
              </td>
              <td>{{ b.baseStat[langKey] }}</td>
              <td>Str {{ b.reqStr || 0 }} / Dex {{ b.reqDex || 0 }}</td>
              <td>
                <div class="token-strip">
                  <button
                    v-for="rwName in b.recommendedRunewords"
                    :key="`tb-${b.id}-${rwName}`"
                    type="button"
                    class="crosslink-chip"
                    @mouseenter="showRunewordTooltip($event, rwName)"
                    @mousemove="moveTooltip($event)"
                    @mouseleave="hideTooltip"
                    @click="$emit('jump-runeword', rwName)"
                  >
                    {{ rwName }}
                  </button>
                </div>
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
import { baseItems } from '../data/baseItems.js'
import { useI18n } from '../composables/useI18n.js'
import { useGameTooltip } from '../composables/useGameTooltip.js'
import StatLine from './StatLine.vue'
import CopyAnchorButton from './CopyAnchorButton.vue'
import D2Icon from './D2Icon.vue'

const { filters, pulsedSlug = '' } = defineProps({
  filters: { type: Object, required: true },
  pulsedSlug: { type: String, default: '' },
})

defineEmits(['jump-slug', 'jump-runeword', 'filter-runewords-by-base'])

const { t, isZH, langKey } = useI18n()
const { showRunewordTooltip, moveTooltip, hideTooltip } = useGameTooltip()
const viewMode = ref('grid')

const baseCategories = [
  { value: 'all', labelKey: 'bases.cat.all', icon: 'all' },
  { value: 'melee', labelKey: 'bases.cat.melee', icon: 'melee' },
  { value: 'polearm', labelKey: 'bases.cat.polearm', icon: 'polearm' },
  { value: 'missile-dagger', labelKey: 'bases.cat.missile-dagger', icon: 'missile-dagger' },
  { value: 'armor', labelKey: 'bases.cat.armor', icon: 'armor' },
  { value: 'shield', labelKey: 'bases.cat.shield', icon: 'shield' },
  { value: 'helm-grimoire', labelKey: 'bases.cat.helm-grimoire', icon: 'helm-grimoire' },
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
.tier-tag {
  font-family: var(--font-display);
  font-size: 10px;
  font-weight: 700;
  color: var(--text-muted);
  letter-spacing: 0.06em;
}

.base-socket-diagram {
  margin: 5px 0 3px;
  display: inline-grid;
  grid-template-columns: repeat(2, 13px);
  gap: 5px;
  padding: 5px 9px;
  background: rgba(0, 0, 0, 0.55);
  border: 1px solid var(--border-subtle);
  border-radius: 2px;
}

.d2-socket-hole {
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, #221e1a 0%, #050404 75%);
  border: 1.5px solid #8a8377;
  box-shadow: 0 0 4px rgba(0, 0, 0, 0.9);
}

.base-specs-body {
  gap: 10px;
}

.ilvl-matrix {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 5px;
}

.ilvl-cell {
  background: #0d0a08;
  border: 1px solid var(--border-subtle);
  border-radius: 2px;
  padding: 5px 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.ilvl-cell--hell {
  border-color: rgba(199, 179, 119, 0.4);
  background: rgba(40, 31, 18, 0.35);
}

.ilvl-head {
  font-size: 10px;
  color: var(--text-muted);
}

.ilvl-val {
  font-size: 13px;
  color: var(--d2-rare);
}

.base-rw-row {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.base-notes-list {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12.5px;
}

.tbl-base-name {
  font-family: var(--font-serif);
  font-weight: 700;
  color: #c8c2b6;
}
</style>
