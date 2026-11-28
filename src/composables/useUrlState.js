/**
 * URL-synced routing, filter query parameters (`URLSearchParams`),
 * and deep-link `#slug` smooth-scroll + border pulse orchestration.
 */
import { ref, reactive, watch, nextTick } from 'vue'

export const VALID_VIEWS = [
  'home',
  'runes',
  'runewords',
  'bases',
  'charms',
  'cube',
  'matcher',
  'translations',
  'breakpoints',
  'mercs',
  'farming',
]

// Backwards-compatible legacy hash mapping (e.g. `#guide` -> `breakpoints`)
const LEGACY_HASH_VIEWS = {
  runes: 'runes',
  runewords: 'runewords',
  matcher: 'matcher',
  cube: 'cube',
  guide: 'breakpoints',
  bases: 'bases',
  charms: 'charms',
  translations: 'translations',
  breakpoints: 'breakpoints',
  mercs: 'mercs',
  farming: 'farming',
}

function inferViewFromHash(hashSlug) {
  if (!hashSlug) return null
  if (LEGACY_HASH_VIEWS[hashSlug]) return LEGACY_HASH_VIEWS[hashSlug]
  if (hashSlug.startsWith('rune-')) return 'runes'
  if (hashSlug.startsWith('rw-')) return 'runewords'
  if (hashSlug.startsWith('base-')) return 'bases'
  if (hashSlug.startsWith('charm-') || hashSlug.startsWith('jewel-')) return 'charms'
  if (hashSlug.startsWith('craft-') || hashSlug.startsWith('cube-')) return 'cube'
  return null
}

export function useUrlState() {
  const activeView = ref('home')
  const pulsedSlug = ref('')
  const navHistoryDepth = ref(0)

  const filters = reactive({
    // Runes
    runeQ: '',
    runeTier: 'all',
    runeUncollected: false,
    // Runewords
    rwQ: '',
    rwCat: 'all',
    rwSockets: 'all',
    rwPatch: 'all',
    rwRune: 'all',
    rwMode: 'contains', // 'contains' | 'max'
    rwUncollected: false,
    // Bases
    baseQ: '',
    baseCat: 'all',
    baseSockets: 'all',
    // Charms & Jewels
    charmQ: '',
    charmCat: 'all',
    // Cube & Crafted
    cubeTab: 'crafted', // 'crafted' | 'recipes' | 'upgrades'
    craftSeries: 'all',
    cubeCat: 'all',
    // Translations
    transQ: '',
    transCat: 'all',
    transOnlyChanged: false,
    // Breakpoints
    bpTab: 'frames', // 'frames' | 'systems'
    bpClass: 'warlock',
    // Farming
    farmNoImmune: 'all',
  })

  let pulseTimer = null
  let isApplyingUrl = false

  function triggerPulse(slug) {
    if (!slug) return
    pulsedSlug.value = slug
    if (pulseTimer) clearTimeout(pulseTimer)
    pulseTimer = setTimeout(() => {
      if (pulsedSlug.value === slug) {
        pulsedSlug.value = ''
      }
    }, 1900)
  }

  async function scrollToSlug(slug) {
    if (!slug) return
    await nextTick()
    const el = document.getElementById(slug)
    if (el) {
      const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
      triggerPulse(slug)
    }
  }

  function readFromLocation() {
    isApplyingUrl = true
    const params = new URLSearchParams(window.location.search)
    const rawHash = window.location.hash.replace(/^#/, '')
    const paramView = params.get('view')
    const inferred = inferViewFromHash(rawHash)

    if (paramView && VALID_VIEWS.includes(paramView)) {
      activeView.value = paramView
    } else if (inferred) {
      activeView.value = inferred
    } else {
      activeView.value = 'home'
    }

    // Hydrate active view filters from URL query parameters
    const v = activeView.value
    if (v === 'runes') {
      filters.runeQ = params.get('q') ?? ''
      filters.runeTier = params.get('tier') ?? 'all'
      filters.runeUncollected = params.get('uncollected') === '1'
    } else if (v === 'runewords') {
      filters.rwQ = params.get('q') ?? ''
      filters.rwCat = params.get('cat') ?? 'all'
      const s = Number(params.get('sockets'))
      filters.rwSockets = [2, 3, 4, 5, 6].includes(s) ? s : 'all'
      filters.rwPatch = params.get('patch') ?? 'all'
      filters.rwRune = params.get('rune') ?? 'all'
      filters.rwMode = params.get('mode') === 'max' ? 'max' : 'contains'
      filters.rwUncollected = params.get('uncollected') === '1'
    } else if (v === 'bases') {
      filters.baseQ = params.get('q') ?? ''
      filters.baseCat = params.get('cat') ?? 'all'
      const s = Number(params.get('sockets'))
      filters.baseSockets = [2, 3, 4, 5, 6].includes(s) ? s : 'all'
    } else if (v === 'charms') {
      filters.charmQ = params.get('q') ?? ''
      filters.charmCat = params.get('cat') ?? 'all'
    } else if (v === 'cube') {
      filters.cubeTab = params.get('tab') ?? 'crafted'
      filters.craftSeries = params.get('series') ?? 'all'
      filters.cubeCat = params.get('cat') ?? 'all'
    } else if (v === 'translations') {
      filters.transQ = params.get('q') ?? ''
      filters.transCat = params.get('cat') ?? 'all'
      filters.transOnlyChanged = params.get('diff') === '1'
    } else if (v === 'breakpoints') {
      filters.bpTab = params.get('tab') ?? 'frames'
      filters.bpClass = params.get('cls') ?? 'warlock'
    } else if (v === 'farming') {
      filters.farmNoImmune = params.get('noImmune') ?? 'all'
    }

    isApplyingUrl = false

    if (rawHash && !LEGACY_HASH_VIEWS[rawHash]) {
      scrollToSlug(rawHash)
    }
  }

  function buildSearchString(view) {
    const p = new URLSearchParams()
    if (view && view !== 'home') {
      p.set('view', view)
    }
    if (view === 'runes') {
      if (filters.runeQ.trim()) p.set('q', filters.runeQ.trim())
      if (filters.runeTier !== 'all') p.set('tier', filters.runeTier)
      if (filters.runeUncollected) p.set('uncollected', '1')
    } else if (view === 'runewords') {
      if (filters.rwQ.trim()) p.set('q', filters.rwQ.trim())
      if (filters.rwCat !== 'all') p.set('cat', filters.rwCat)
      if (filters.rwSockets !== 'all') p.set('sockets', String(filters.rwSockets))
      if (filters.rwPatch !== 'all') p.set('patch', filters.rwPatch)
      if (filters.rwRune !== 'all') p.set('rune', filters.rwRune)
      if (filters.rwMode === 'max') p.set('mode', 'max')
      if (filters.rwUncollected) p.set('uncollected', '1')
    } else if (view === 'bases') {
      if (filters.baseQ.trim()) p.set('q', filters.baseQ.trim())
      if (filters.baseCat !== 'all') p.set('cat', filters.baseCat)
      if (filters.baseSockets !== 'all') p.set('sockets', String(filters.baseSockets))
    } else if (view === 'charms') {
      if (filters.charmQ.trim()) p.set('q', filters.charmQ.trim())
      if (filters.charmCat !== 'all') p.set('cat', filters.charmCat)
    } else if (view === 'cube') {
      if (filters.cubeTab !== 'crafted') p.set('tab', filters.cubeTab)
      if (filters.craftSeries !== 'all') p.set('series', filters.craftSeries)
      if (filters.cubeCat !== 'all') p.set('cat', filters.cubeCat)
    } else if (view === 'translations') {
      if (filters.transQ.trim()) p.set('q', filters.transQ.trim())
      if (filters.transCat !== 'all') p.set('cat', filters.transCat)
      if (filters.transOnlyChanged) p.set('diff', '1')
    } else if (view === 'breakpoints') {
      if (filters.bpTab !== 'frames') p.set('tab', filters.bpTab)
      if (filters.bpClass !== 'warlock') p.set('cls', filters.bpClass)
    } else if (view === 'farming') {
      if (filters.farmNoImmune !== 'all') p.set('noImmune', filters.farmNoImmune)
    }
    const str = p.toString()
    return str ? `?${str}` : window.location.pathname
  }

  function syncUrl(push = false, hashSlug = '') {
    if (isApplyingUrl) return
    const queryPart = buildSearchString(activeView.value)
    const base = queryPart.startsWith('?') ? `${window.location.pathname}${queryPart}` : queryPart
    const hashPart = hashSlug ? `#${hashSlug}` : ''
    const nextUrl = `${base}${hashPart}`
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`
    if (nextUrl === currentUrl) return

    if (push) {
      window.history.pushState(null, '', nextUrl)
      navHistoryDepth.value += 1
    } else {
      window.history.replaceState(null, '', nextUrl)
    }
  }

  function navigateTo(view, presetFilters = null, slug = '') {
    if (!VALID_VIEWS.includes(view)) return
    isApplyingUrl = true
    activeView.value = view

    if (presetFilters) {
      Object.assign(filters, presetFilters)
    }
    isApplyingUrl = false

    syncUrl(true, slug)

    if (slug) {
      scrollToSlug(slug)
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }

  // Replace URL silently when filter chips or search queries change inside a view
  watch(
    filters,
    () => {
      if (!isApplyingUrl) {
        const keepHash = window.location.hash.replace(/^#/, '')
        const preserve = keepHash && !LEGACY_HASH_VIEWS[keepHash] ? keepHash : ''
        syncUrl(false, preserve)
      }
    },
    { deep: true },
  )

  return {
    activeView,
    filters,
    pulsedSlug,
    navHistoryDepth,
    readFromLocation,
    navigateTo,
    scrollToSlug,
    triggerPulse,
  }
}
