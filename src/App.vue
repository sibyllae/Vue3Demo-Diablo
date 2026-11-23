<template>
  <AppHeader
    :active-tab="activeTab"
    :counts="tabCounts"
    @select-tab="selectTab"
  />

  <main>
    <HeroSection
      :total-runes="totalRunes"
      :total-runewords="totalRunewords"
      :total-cube-recipes="totalCubeRecipes"
      :active-tab="activeTab"
      @select-tab="selectTab"
      @focus-search="focusPrimarySearch"
    />

    <!-- Runes Section -->
    <section v-show="activeTab === 'runes'" class="section" id="runes">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">{{ t('runes.title') }}</h2>
          <p class="section-subtitle">{{ t('runes.subtitle') }}</p>
        </div>

        <FilterToolbar
          ref="runeToolbar"
          v-model="runeSearch"
          :placeholder="t('runes.search')"
          :result-count="filteredRunes.length"
          :enable-shortcut="activeTab === 'runes'"
        >
          <template #filters>
            <div class="pill-group">
              <button
                v-for="tier in runeTiers"
                :key="tier.value"
                type="button"
                class="pill-btn"
                :class="{ active: runeTier === tier.value }"
                :aria-pressed="runeTier === tier.value"
                @click="runeTier = tier.value"
              >
                {{ t(tier.labelKey) }}
              </button>

              <button
                type="button"
                class="pill-btn"
                :class="{ active: runeOnlyUncollected }"
                :aria-pressed="runeOnlyUncollected"
                @click="runeOnlyUncollected = !runeOnlyUncollected"
              >
                {{ t('runewords.onlyUncollected') }}
              </button>
            </div>

            <div class="chronicle-bar tabular-nums">
              <span class="chronicle-text">
                {{ t('chronicle.label') }} {{ runeProgress.collected }} / {{ runeProgress.total }} ({{ runeProgress.percent }}%)
              </span>
              <div class="chronicle-track" aria-hidden="true">
                <div class="chronicle-fill" :style="{ width: `${runeProgress.percent}%` }"></div>
              </div>
            </div>
          </template>
        </FilterToolbar>

        <div v-if="filteredRunes.length > 0" class="grid-runes">
          <RuneCard
            v-for="rune in filteredRunes"
            :key="rune.id"
            :rune="rune"
            :collected="collectedRuneIds.has(rune.id)"
            @select="openRuneDetail"
            @toggle-collected="toggleCollectedRune"
          />
        </div>

        <div v-else class="empty-state">
          <p>{{ t('runes.empty') }}</p>
          <button type="button" class="pill-btn" @click="resetRuneFilters">
            {{ t('common.clear') }}
          </button>
        </div>
      </div>
    </section>

    <!-- Runewords Section -->
    <section v-show="activeTab === 'runewords'" class="section" id="runewords">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">{{ t('runewords.title') }}</h2>
          <p class="section-subtitle">{{ t('runewords.subtitle') }}</p>
        </div>

        <FilterToolbar
          ref="runewordToolbar"
          v-model="runewordSearch"
          :placeholder="t('runewords.search')"
          :result-count="filteredRunewords.length"
          :enable-shortcut="activeTab === 'runewords'"
        >
          <template #filters>
            <div class="rw-filter-groups">
              <div class="pill-group">
                <button
                  type="button"
                  class="pill-btn"
                  :class="{ active: runewordSockets === 'all' }"
                  @click="runewordSockets = 'all'"
                >
                  {{ t('runewords.socketAll') }}
                </button>
                <button
                  v-for="sock in socketOptions"
                  :key="sock"
                  type="button"
                  class="pill-btn tabular-nums"
                  :class="{ active: runewordSockets === sock }"
                  @click="runewordSockets = sock"
                >
                  {{ t('runewords.sockets', { count: sock }) }}
                </button>
              </div>

              <span class="filter-divider" aria-hidden="true"></span>

              <div class="pill-group">
                <button
                  v-for="cat in runewordCategories"
                  :key="cat.value"
                  type="button"
                  class="pill-btn"
                  :class="{ active: runewordCategory === cat.value }"
                  @click="runewordCategory = cat.value"
                >
                  {{ t(cat.labelKey) }}
                </button>
              </div>

              <span class="filter-divider" aria-hidden="true"></span>

              <div class="pill-group">
                <button
                  type="button"
                  class="pill-btn"
                  :class="{ active: runewordPatch === 'all' }"
                  @click="runewordPatch = 'all'"
                >
                  {{ t('runewords.patchAll') }}
                </button>
                <button
                  v-for="p in patchOptions"
                  :key="p"
                  type="button"
                  class="pill-btn"
                  :class="{ active: runewordPatch === p }"
                  @click="runewordPatch = p"
                >
                  {{ p }}
                </button>
              </div>
            </div>

            <div class="rw-utility-actions">
              <div class="chronicle-bar tabular-nums">
                <span class="chronicle-text">
                  {{ t('chronicle.label') }} {{ runewordProgress.collected }} / {{ runewordProgress.total }} ({{ runewordProgress.percent }}%)
                </span>
                <div class="chronicle-track" aria-hidden="true">
                  <div class="chronicle-fill" :style="{ width: `${runewordProgress.percent}%` }"></div>
                </div>
              </div>

              <button
                type="button"
                class="pill-btn"
                :class="{ active: runewordOnlyUncollected }"
                @click="runewordOnlyUncollected = !runewordOnlyUncollected"
              >
                {{ t('runewords.onlyUncollected') }}
              </button>

              <button
                type="button"
                class="pill-btn"
                @click="expandAllRunewords = !expandAllRunewords"
              >
                {{ expandAllRunewords ? t('runewords.collapseAll') : t('runewords.expandAll') }}
              </button>

              <button
                v-if="hasActiveRunewordFilters"
                type="button"
                class="pill-btn pill-btn--reset"
                @click="resetRunewordFilters"
              >
                {{ t('common.clear') }}
              </button>
            </div>
          </template>
        </FilterToolbar>

        <!-- Active Rune Filter Banner -->
        <div v-if="selectedRuneFilter" class="active-rune-banner">
          <span>
            {{ t('runewords.activeRuneFilter') }}
            <strong class="banner-rune">{{ selectedRuneFilter }}</strong>
          </span>
          <button
            type="button"
            class="banner-clear"
            @click="selectedRuneFilter = null"
          >
            ✕ {{ t('common.clear') }}
          </button>
        </div>

        <div v-if="filteredRunewords.length > 0" class="grid-runewords">
          <RunewordCard
            v-for="rw in filteredRunewords"
            :key="rw.id"
            :runeword="rw"
            :force-expanded="expandAllRunewords"
            :collected="collectedRunewordIds.has(rw.id)"
            @inspect-rune="openRuneDetail"
            @toggle-collected="toggleCollectedRuneword"
          />
        </div>

        <div v-else class="empty-state">
          <p>{{ t('runewords.empty') }}</p>
          <button type="button" class="pill-btn" @click="resetRunewordFilters">
            {{ t('common.clear') }}
          </button>
        </div>
      </div>
    </section>

    <!-- My Runes Matcher -->
    <RuneMatcherSection
      v-show="activeTab === 'matcher'"
      :owned-runes="ownedRuneNames"
      :results="matcherResults"
      @toggle-rune="toggleOwnedRune"
      @preset="selectOwnedPreset"
      @inspect-rune="openRuneDetail"
    />

    <!-- Horadric Cube Section -->
    <CubeSection
      v-show="activeTab === 'cube'"
      v-model:category="cubeCategory"
      :recipes="filteredCubeRecipes"
      @inspect-rune="openRuneDetail"
    />

    <!-- 8-Class Breakpoints & 2026 RotW/3.4 Guide -->
    <GuideSection v-show="activeTab === 'guide'" />
  </main>

  <RuneDetailModal
    :rune="inspectedRune"
    @close="inspectedRune = null"
    @filter-runewords="handleFilterRunewordsByRune"
  />

  <AppFooter @select-tab="selectTab" />
</template>

<script setup>
import { ref, computed, nextTick, onMounted, onUnmounted, useTemplateRef } from 'vue'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import HeroSection from './components/HeroSection.vue'
import FilterToolbar from './components/FilterToolbar.vue'
import RuneCard from './components/RuneCard.vue'
import RuneDetailModal from './components/RuneDetailModal.vue'
import RunewordCard from './components/RunewordCard.vue'
import RuneMatcherSection from './components/RuneMatcherSection.vue'
import CubeSection from './components/CubeSection.vue'
import GuideSection from './components/GuideSection.vue'
import { useI18n } from './composables/useI18n.js'
import { useChronicle } from './composables/useChronicle.js'
import { useD2RFilters } from './composables/useD2RFilters.js'

const VALID_TABS = ['runes', 'runewords', 'matcher', 'cube', 'guide']

function readTabFromHash() {
  const hash = window.location.hash.replace(/^#/, '')
  return VALID_TABS.includes(hash) ? hash : 'runes'
}

const { t } = useI18n()
const activeTab = ref(readTabFromHash())
const runeToolbar = useTemplateRef('runeToolbar')
const runewordToolbar = useTemplateRef('runewordToolbar')

const chronicle = useChronicle()
const {
  collectedRuneIds,
  collectedRunewordIds,
  ownedRuneNames,
  matcherResults,
  runeProgress,
  runewordProgress,
  toggleCollectedRune,
  toggleCollectedRuneword,
  toggleOwnedRune,
  selectOwnedPreset,
} = chronicle

const {
  totalRunes,
  totalRunewords,
  totalCubeRecipes,
  runeSearch,
  runeTier,
  runeOnlyUncollected,
  inspectedRune,
  runewordSearch,
  runewordSockets,
  runewordCategory,
  runewordPatch,
  runewordOnlyUncollected,
  selectedRuneFilter,
  expandAllRunewords,
  cubeCategory,
  filteredRunes,
  filteredRunewords,
  filteredCubeRecipes,
  hasActiveRunewordFilters,
  resetRuneFilters,
  resetRunewordFilters,
  filterRunewordsByRune,
  openRuneDetail,
} = useD2RFilters(chronicle)

const tabCounts = computed(() => ({
  runes: totalRunes,
  runewords: totalRunewords,
  matcher: matcherResults.value.craftable.length,
  cube: totalCubeRecipes,
  guide: null,
}))

const runeTiers = [
  { value: 'all', labelKey: 'runes.tier.all' },
  { value: 'low', labelKey: 'runes.tier.low' },
  { value: 'mid', labelKey: 'runes.tier.mid' },
  { value: 'high', labelKey: 'runes.tier.high' },
]

const socketOptions = [2, 3, 4, 5, 6]
const patchOptions = ['RotW', '3.4', '2.6', '2.4']

const runewordCategories = [
  { value: 'all', labelKey: 'runewords.cat.all' },
  { value: 'weapon', labelKey: 'runewords.cat.weapon' },
  { value: 'armor', labelKey: 'runewords.cat.armor' },
  { value: 'helm', labelKey: 'runewords.cat.helm' },
  { value: 'shield', labelKey: 'runewords.cat.shield' },
]

const selectTab = (tabId) => {
  if (!VALID_TABS.includes(tabId)) return
  activeTab.value = tabId
  if (window.location.hash !== `#${tabId}`) {
    window.history.replaceState(null, '', `#${tabId}`)
  }
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const handleFilterRunewordsByRune = (runeName) => {
  filterRunewordsByRune(runeName)
  selectTab('runewords')
}

const focusPrimarySearch = async () => {
  if (activeTab.value === 'runewords') {
    runewordToolbar.value?.focus()
    return
  }
  if (activeTab.value !== 'runes') {
    selectTab('runes')
    await nextTick()
  }
  runeToolbar.value?.focus()
}

const onHashChange = () => {
  activeTab.value = readTabFromHash()
}

const onGlobalSearchShortcut = (e) => {
  if (activeTab.value === 'runes' || activeTab.value === 'runewords') return
  const tag = document.activeElement?.tagName
  const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.isContentEditable
  if ((e.key === '/' && !isTyping) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
    e.preventDefault()
    focusPrimarySearch()
  }
}

onMounted(() => {
  window.addEventListener('hashchange', onHashChange)
  window.addEventListener('keydown', onGlobalSearchShortcut)
})

onUnmounted(() => {
  window.removeEventListener('hashchange', onHashChange)
  window.removeEventListener('keydown', onGlobalSearchShortcut)
})
</script>

<style scoped>
.rw-filter-groups {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
}

.filter-divider {
  width: 1px;
  height: 18px;
  background: var(--color-border);
}

.rw-utility-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.chronicle-bar {
  display: flex;
  align-items: center;
  gap: 10px;
}

.chronicle-text {
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--color-gold-bright);
  white-space: nowrap;
}

.chronicle-track {
  width: 78px;
  height: 5px;
  border-radius: 1px;
  background: var(--color-bg-recessed);
  border: 1px solid var(--color-border);
  overflow: hidden;
}

.chronicle-fill {
  height: 100%;
  background: var(--color-gold);
  transition: width var(--transition-normal);
}

.pill-btn--reset {
  border-color: var(--color-red-border);
  color: var(--color-red-bright);
}

.pill-btn--reset:hover {
  background: var(--color-red-bg);
  border-color: var(--color-red-bright);
}

.active-rune-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
  padding: 9px 14px;
  margin-bottom: var(--space-md);
  border-radius: var(--radius-sm);
  background: var(--color-rune-bg);
  border: 1px solid var(--color-rune-border);
  font-size: 0.86rem;
}

.banner-rune {
  font-family: var(--font-display);
  color: var(--color-rune-bright);
  margin-left: 4px;
}

.banner-clear {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--color-gold-bright);
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-2xl) 0;
  color: var(--color-text-secondary);
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-md);
}

@media (max-width: 768px) {
  .filter-divider {
    display: none;
  }
}
</style>
