<template>
  <AppHeader
    :active-view="activeView"
    :owned-count="ownedRuneNames.size"
    :craftable-count="matcherResults.craftable.length"
    @select-view="onSelectView"
    @open-search="searchModalOpen = true"
  />

  <main class="obs-main">
    <!-- Sanctuary Command Desk (Home) -->
    <LaunchpadView
      v-if="activeView === 'home'"
      :rune-progress="runeProgress"
      :runeword-progress="runewordProgress"
      :owned-runes="ownedRuneNames"
      :craftable-count="matcherResults.craftable.length"
      :almost-count="matcherResults.almostReady.length"
      @select-view="onSelectView"
      @open-search="searchModalOpen = true"
      @toggle-owned-rune="toggleOwnedRune"
      @jump-runeword="handleJumpRuneword"
      @navigate-shortcut="handleSearchNavigate"
    />

    <!-- Core Catalog 1: 33 Runes -->
    <RunesCatalogView
      v-else-if="activeView === 'runes'"
      :filters="filters"
      :collected-rune-ids="collectedRuneIds"
      :owned-runes="ownedRuneNames"
      :pulsed-slug="pulsedSlug"
      @jump-slug="handleJumpSlug"
      @toggle-collected="toggleCollectedRune"
      @toggle-owned-rune="toggleOwnedRune"
      @inspect-rune="openRuneDetail"
      @filter-runewords-by-rune="handleFilterRunewordsByRune"
    />

    <!-- Core Catalog 2: 98 Runewords -->
    <RunewordsCatalogView
      v-else-if="activeView === 'runewords'"
      :filters="filters"
      :collected-runeword-ids="collectedRunewordIds"
      :owned-runes="ownedRuneNames"
      :pulsed-slug="pulsedSlug"
      @jump-slug="handleJumpSlug"
      @toggle-collected="toggleCollectedRuneword"
      @inspect-rune="openRuneDetail"
      @browse-bases="handleBrowseBases"
    />

    <!-- Core Catalog 3: Base Items & Max Sockets -->
    <BasesCatalogView
      v-else-if="activeView === 'bases'"
      :filters="filters"
      :pulsed-slug="pulsedSlug"
      @jump-slug="handleJumpSlug"
      @jump-runeword="handleJumpRuneword"
      @filter-runewords-by-base="handleFilterRunewordsByBase"
    />

    <!-- Core Catalog 4: Sunder Charms, Unique Charms & Colossal Jewels -->
    <CharmsCatalogView
      v-else-if="activeView === 'charms'"
      :filters="filters"
      :pulsed-slug="pulsedSlug"
      @jump-slug="handleJumpSlug"
    />

    <!-- Core Catalog 5: 4-Series Crafted Items & Horadric Cube -->
    <CubeSection
      v-else-if="activeView === 'cube'"
      :filters="filters"
      :pulsed-slug="pulsedSlug"
      @jump-slug="handleJumpSlug"
      @inspect-rune="openRuneDetail"
    />

    <!-- Tool 1: Horadric Rune Stash Calculator -->
    <RuneMatcherSection
      v-else-if="activeView === 'matcher'"
      :owned-runes="ownedRuneNames"
      :results="matcherResults"
      @toggle-rune="toggleOwnedRune"
      @preset="selectOwnedPreset"
      @inspect-rune="openRuneDetail"
      @jump-runeword="handleJumpRuneword"
    />

    <!-- Tool 2: Legacy vs D2R Lexicon -->
    <TranslationsView
      v-else-if="activeView === 'translations'"
      :filters="filters"
      :pulsed-slug="pulsedSlug"
      @navigate-link="handleTranslationLink"
    />

    <!-- Tool 3: 8-Class Breakpoints & RotW Systems -->
    <GuideSection
      v-else-if="activeView === 'breakpoints'"
      :filters="filters"
      @view-colossal-jewels="navigateTo('charms', { charmQ: '', charmCat: 'colossal-jewel' })"
    />

    <!-- Tool 4: Act 1/2/3/5 Mercenary Guide -->
    <MercsView
      v-else-if="activeView === 'mercs'"
      :pulsed-slug="pulsedSlug"
      @jump-runeword="handleJumpRuneword"
    />

    <!-- Tool 5: Alvl 85 Farming Immunity Matrix & Pandemonium Ubers -->
    <FarmingView
      v-else-if="activeView === 'farming'"
      :filters="filters"
      :pulsed-slug="pulsedSlug"
    />
  </main>

  <!-- Floating Scroll-to-Filters Button -->
  <button
    v-if="showElevator && activeView !== 'home'"
    type="button"
    class="floating-elevator-btn"
    :class="{ 'floating-elevator-btn--shifted': showStandaloneBack }"
    @click="scrollToTopFilters"
  >
    {{ t('common.elevator') }}
  </button>

  <!-- Standalone PWA Back Aid -->
  <button
    v-if="showStandaloneBack"
    type="button"
    class="pwa-back-btn"
    :aria-label="t('common.pwaBack')"
    @click="handleStandaloneBack"
  >
    ← {{ t('common.pwaBack') }}
  </button>

  <!-- Global Search Modal (`Q`) -->
  <GlobalSearchModal
    v-model:open="searchModalOpen"
    @navigate="handleSearchNavigate"
  />

  <!-- Rune Quick Inspector Modal -->
  <RuneDetailModal
    :rune="inspectedRune"
    @close="inspectedRune = null"
    @filter-runewords="handleFilterRunewordsByRune"
    @jump-runeword="handleJumpRuneword"
  />

  <!-- Global D2R In-Game Floating Tooltip -->
  <GameTooltipOverlay />

  <AppFooter />
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import LaunchpadView from './components/LaunchpadView.vue'
import RunesCatalogView from './components/RunesCatalogView.vue'
import RunewordsCatalogView from './components/RunewordsCatalogView.vue'
import BasesCatalogView from './components/BasesCatalogView.vue'
import CharmsCatalogView from './components/CharmsCatalogView.vue'
import CubeSection from './components/CubeSection.vue'
import RuneMatcherSection from './components/RuneMatcherSection.vue'
import TranslationsView from './components/TranslationsView.vue'
import GuideSection from './components/GuideSection.vue'
import MercsView from './components/MercsView.vue'
import FarmingView from './components/FarmingView.vue'
import GlobalSearchModal from './components/GlobalSearchModal.vue'
import RuneDetailModal from './components/RuneDetailModal.vue'
import GameTooltipOverlay from './components/GameTooltipOverlay.vue'
import { runes } from './data/runes.js'
import { makeSlug } from './utils/formatters.js'
import { useI18n } from './composables/useI18n.js'
import { useChronicle } from './composables/useChronicle.js'
import { useUrlState } from './composables/useUrlState.js'
import { useGameTooltip } from './composables/useGameTooltip.js'

const { t } = useI18n()
const { hideTooltip } = useGameTooltip()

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
} = useChronicle()

const {
  activeView,
  filters,
  pulsedSlug,
  navHistoryDepth,
  readFromLocation,
  navigateTo,
  scrollToSlug,
} = useUrlState()

const searchModalOpen = ref(false)
const inspectedRune = ref(null)
const showElevator = ref(false)
const isStandalonePwa = ref(false)

const showStandaloneBack = computed(
  () => isStandalonePwa.value && activeView.value !== 'home',
)

watch(activeView, () => {
  hideTooltip()
})

function onSelectView(viewId, preset = null) {
  hideTooltip()
  navigateTo(viewId, preset, '')
}

function handleJumpSlug(slug) {
  const url = new URL(window.location.href)
  url.hash = `#${slug}`
  window.history.replaceState(null, '', url.toString())
  scrollToSlug(slug)
}

function openRuneDetail(runeOrName) {
  hideTooltip()
  const target =
    typeof runeOrName === 'string'
      ? runes.find((r) => r.name === runeOrName)
      : runeOrName
  if (target) inspectedRune.value = target
}

function handleFilterRunewordsByRune(runeName) {
  inspectedRune.value = null
  navigateTo('runewords', {
    rwQ: '',
    rwCat: 'all',
    rwSockets: 'all',
    rwPatch: 'all',
    rwRune: runeName,
    rwMode: 'contains',
    rwUncollected: false,
    rwOnlyCraftable: false,
  })
}

function handleJumpRuneword(rwName) {
  inspectedRune.value = null
  hideTooltip()
  navigateTo(
    'runewords',
    {
      rwQ: '',
      rwCat: 'all',
      rwSockets: 'all',
      rwPatch: 'all',
      rwRune: 'all',
      rwUncollected: false,
      rwOnlyCraftable: false,
    },
    makeSlug('rw', rwName),
  )
}

function handleBrowseBases(sockets) {
  navigateTo('bases', {
    baseQ: '',
    baseCat: 'all',
    baseSockets: sockets,
  })
}

function handleFilterRunewordsByBase(base) {
  const catMap = {
    melee: 'weapon',
    polearm: 'weapon',
    'missile-dagger': 'weapon',
    armor: 'armor',
    shield: 'shield',
    'helm-grimoire': base.id.includes('grimoire') ? 'shield' : 'helm',
  }
  navigateTo('runewords', {
    rwQ: '',
    rwCat: catMap[base.category] ?? 'all',
    rwSockets: 'all',
    rwPatch: 'all',
    rwRune: 'all',
    rwUncollected: false,
    rwOnlyCraftable: false,
  })
}

function handleTranslationLink(link) {
  if (!link) return
  navigateTo(link.view, null, link.slug || '')
}

function handleSearchNavigate({ view, preset, slug }) {
  hideTooltip()
  navigateTo(view, preset || null, slug || '')
}

function scrollToTopFilters() {
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
}

function handleStandaloneBack() {
  if (navHistoryDepth.value > 0) {
    navHistoryDepth.value -= 1
    window.history.back()
  } else {
    navigateTo('home')
  }
}

function onScroll() {
  showElevator.value = window.scrollY > window.innerHeight * 1.4
}

function onPopState() {
  readFromLocation()
}

let standaloneMql = null
function updateStandaloneState() {
  isStandalonePwa.value =
    Boolean(window.matchMedia?.('(display-mode: standalone)').matches) ||
    Boolean(window.navigator?.standalone)
}

onMounted(() => {
  readFromLocation()
  updateStandaloneState()
  standaloneMql = window.matchMedia?.('(display-mode: standalone)')
  standaloneMql?.addEventListener?.('change', updateStandaloneState)
  window.addEventListener('popstate', onPopState)
  window.addEventListener('hashchange', onPopState)
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  standaloneMql?.removeEventListener?.('change', updateStandaloneState)
  window.removeEventListener('popstate', onPopState)
  window.removeEventListener('hashchange', onPopState)
  window.removeEventListener('scroll', onScroll)
})
</script>

<style scoped>
.obs-main {
  min-height: calc(100vh - var(--header-height) - 52px);
}

.floating-elevator-btn {
  position: fixed;
  right: 16px;
  bottom: calc(20px + env(safe-area-inset-bottom, 0px));
  z-index: 95;
  padding: 8px 14px;
  font-family: var(--font-serif);
  font-size: 12.5px;
  font-weight: 700;
  color: var(--d2-unique-bright);
  background: rgba(16, 13, 10, 0.95);
  border: 1px solid var(--border-gold);
  border-radius: var(--radius-sm);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.75);
  transition: border-color var(--transition-fast), color var(--transition-fast);
}

.floating-elevator-btn:hover {
  border-color: var(--d2-unique-bright);
  color: #ffffff;
}

.floating-elevator-btn--shifted {
  bottom: calc(64px + env(safe-area-inset-bottom, 0px));
}

.pwa-back-btn {
  position: fixed;
  right: 16px;
  bottom: calc(20px + env(safe-area-inset-bottom, 0px));
  z-index: 96;
  min-height: 38px;
  padding: 8px 14px;
  font-size: 13px;
  font-weight: 700;
  color: var(--d2-unique-bright);
  background: rgba(16, 13, 10, 0.95);
  border: 1px solid var(--d2-unique);
  border-radius: var(--radius-sm);
}
</style>
