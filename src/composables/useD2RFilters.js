/**
 * Centralized filtering & interactive selection state for Runes, Runewords, and Cube Recipes.
 */
import { ref, computed } from 'vue'
import { runes } from '../data/runes.js'
import { runewords } from '../data/runewords.js'
import { cubeRecipes } from '../data/cubeRecipes.js'

export function useD2RFilters(chronicle = null) {
  // Runes state
  const runeSearch = ref('')
  const runeTier = ref('all') // 'all' | 'low' | 'mid' | 'high'
  const runeOnlyUncollected = ref(false)
  const inspectedRune = ref(null)

  // Runewords state
  const runewordSearch = ref('')
  const runewordSockets = ref('all') // 'all' | 2 | 3 | 4 | 5 | 6
  const runewordCategory = ref('all') // 'all' | 'weapon' | 'armor' | 'helm' | 'shield'
  const runewordPatch = ref('all') // 'all' | 'RotW' | '3.4' | '2.6' | '2.4'
  const runewordOnlyUncollected = ref(false)
  const selectedRuneFilter = ref(null) // e.g. 'Ber'
  const expandAllRunewords = ref(false)

  // Cube state
  const cubeCategory = ref('all') // 'all' | 'socket' | 'upgrade' | 'craft' | 'utility'

  const filteredRunes = computed(() => {
    const q = runeSearch.value.trim().toLowerCase()
    return runes.filter((r) => {
      if (runeTier.value !== 'all' && r.tier !== runeTier.value) return false
      if (runeOnlyUncollected.value && chronicle?.collectedRuneIds.value.has(r.id)) {
        return false
      }
      if (!q) return true
      return (
        String(r.id) === q ||
        `#${r.id}` === q ||
        r.name.toLowerCase().includes(q) ||
        r.nameTW.includes(q) ||
        r.weapon.zh.toLowerCase().includes(q) ||
        r.weapon.en.toLowerCase().includes(q) ||
        r.armor.zh.toLowerCase().includes(q) ||
        r.armor.en.toLowerCase().includes(q) ||
        r.shield.zh.toLowerCase().includes(q) ||
        r.shield.en.toLowerCase().includes(q)
      )
    })
  })

  const filteredRunewords = computed(() => {
    const q = runewordSearch.value.trim().toLowerCase()
    return runewords.filter((rw) => {
      if (runewordSockets.value !== 'all' && rw.sockets !== runewordSockets.value) {
        return false
      }
      if (
        runewordCategory.value !== 'all' &&
        !rw.categories.includes(runewordCategory.value)
      ) {
        return false
      }
      if (runewordPatch.value !== 'all' && rw.patch !== runewordPatch.value) {
        return false
      }
      if (runewordOnlyUncollected.value && chronicle?.collectedRunewordIds.value.has(rw.id)) {
        return false
      }
      if (
        selectedRuneFilter.value &&
        !rw.runes.includes(selectedRuneFilter.value)
      ) {
        return false
      }
      if (!q) return true
      return (
        rw.name.toLowerCase().includes(q) ||
        rw.nameTW.includes(q) ||
        rw.runes.some((r) => r.toLowerCase().includes(q)) ||
        rw.itemTypes.zh.some((t) => t.toLowerCase().includes(q)) ||
        rw.itemTypes.en.some((t) => t.toLowerCase().includes(q)) ||
        rw.properties.zh.some((p) => p.toLowerCase().includes(q)) ||
        rw.properties.en.some((p) => p.toLowerCase().includes(q))
      )
    })
  })

  const filteredCubeRecipes = computed(() => {
    if (cubeCategory.value === 'all') return cubeRecipes
    return cubeRecipes.filter((c) => c.category === cubeCategory.value)
  })

  const hasActiveRunewordFilters = computed(
    () =>
      runewordSearch.value.trim() !== '' ||
      runewordSockets.value !== 'all' ||
      runewordCategory.value !== 'all' ||
      runewordPatch.value !== 'all' ||
      runewordOnlyUncollected.value ||
      selectedRuneFilter.value !== null,
  )

  const resetRuneFilters = () => {
    runeSearch.value = ''
    runeTier.value = 'all'
    runeOnlyUncollected.value = false
  }

  const resetRunewordFilters = () => {
    runewordSearch.value = ''
    runewordSockets.value = 'all'
    runewordCategory.value = 'all'
    runewordPatch.value = 'all'
    runewordOnlyUncollected.value = false
    selectedRuneFilter.value = null
  }

  const filterRunewordsByRune = (runeName) => {
    selectedRuneFilter.value = runeName
    inspectedRune.value = null
    const el = document.getElementById('runewords')
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const openRuneDetail = (runeOrName) => {
    const target =
      typeof runeOrName === 'string'
        ? runes.find((r) => r.name === runeOrName)
        : runeOrName
    if (target) {
      inspectedRune.value = target
    }
  }

  return {
    // Counts
    totalRunes: runes.length,
    totalRunewords: runewords.length,
    totalCubeRecipes: cubeRecipes.length,
    // State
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
    // Computed
    filteredRunes,
    filteredRunewords,
    filteredCubeRecipes,
    hasActiveRunewordFilters,
    // Actions
    resetRuneFilters,
    resetRunewordFilters,
    filterRunewordsByRune,
    openRuneDetail,
  }
}
