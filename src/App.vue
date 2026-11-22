<template>
  <AppHeader />

  <main>
    <HeroSection
      :total-runes="totalRunes"
      :total-runewords="totalRunewords"
      :total-cube-recipes="totalCubeRecipes"
      @focus-search="focusPrimarySearch"
    />

    <!-- Runes Section -->
    <section class="section" id="runes">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">{{ t('runes.title') }}</h2>
          <p class="section-subtitle">{{ t('runes.subtitle') }}</p>
          <hr class="separator" />
        </div>

        <FilterToolbar
          ref="runeToolbar"
          v-model="runeSearch"
          :placeholder="t('runes.search')"
          :result-count="filteredRunes.length"
          enable-shortcut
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
                {{ t('chronicle.label') }}: {{ runeProgress.collected }} / {{ runeProgress.total }} ({{ runeProgress.percent }}%)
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
    <section class="section" id="runewords">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">{{ t('runewords.title') }}</h2>
          <p class="section-subtitle">{{ t('runewords.subtitle') }}</p>
          <hr class="separator" />
        </div>

        <FilterToolbar
          v-model="runewordSearch"
          :placeholder="t('runewords.search')"
          :result-count="filteredRunewords.length"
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
                  {{ t('chronicle.label') }}: {{ runewordProgress.collected }} / {{ runewordProgress.total }} ({{ runewordProgress.percent }}%)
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
      :owned-runes="ownedRuneNames"
      :results="matcherResults"
      @toggle-rune="toggleOwnedRune"
      @preset="selectOwnedPreset"
      @inspect-rune="openRuneDetail"
    />

    <!-- Horadric Cube Section -->
    <CubeSection
      v-model:category="cubeCategory"
      :recipes="filteredCubeRecipes"
      @inspect-rune="openRuneDetail"
    />

    <!-- 8-Class Breakpoints & 2026 RotW/3.4 Guide -->
    <GuideSection />
  </main>

  <RuneDetailModal
    :rune="inspectedRune"
    @close="inspectedRune = null"
    @filter-runewords="filterRunewordsByRune"
  />

  <AppFooter />
</template>

<script setup>
import { useTemplateRef } from 'vue'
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

const { t } = useI18n()
const runeToolbar = useTemplateRef('runeToolbar')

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

const focusPrimarySearch = () => {
  runeToolbar.value?.focus()
}
</script>

<style scoped>
.rw-filter-groups {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm) var(--space-md);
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
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--color-gold-bright);
  white-space: nowrap;
}

.chronicle-track {
  width: 84px;
  height: 6px;
  border-radius: var(--radius-pill);
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
}

.chronicle-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--color-gold), var(--color-gold-bright));
  border-radius: var(--radius-pill);
  transition: width var(--transition-normal);
}

.pill-btn--reset {
  border-color: rgba(196, 30, 58, 0.35);
  color: #ff9ba8;
}

.active-rune-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
  padding: 10px 16px;
  margin-bottom: var(--space-lg);
  border-radius: var(--radius-md);
  background: rgba(212, 175, 55, 0.1);
  border: 1px solid rgba(212, 175, 55, 0.32);
  font-size: 0.9rem;
}

.banner-rune {
  font-family: var(--font-display);
  color: var(--color-gold-bright);
  margin-left: 4px;
}

.banner-clear {
  font-size: 0.82rem;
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
}
</style>
