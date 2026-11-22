/**
 * Persistent Chronicle (Holy Grail) progress + Owned Runes Matcher state
 * Stored safely in localStorage.
 */
import { ref, computed } from 'vue'
import { runes } from '../data/runes.js'
import { runewords } from '../data/runewords.js'

const CHRONICLE_RUNES_KEY = 'd2r-chronicle-runes'
const CHRONICLE_RW_KEY = 'd2r-chronicle-runewords'
const OWNED_RUNES_KEY = 'd2r-owned-runes'

function readIdSet(key) {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return new Set()
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? new Set(parsed) : new Set()
  } catch {
    return new Set()
  }
}

function writeIdSet(key, set) {
  try {
    window.localStorage.setItem(key, JSON.stringify([...set]))
  } catch {
    // Ignore storage errors in private browsing
  }
}

export function useChronicle() {
  const collectedRuneIds = ref(readIdSet(CHRONICLE_RUNES_KEY))
  const collectedRunewordIds = ref(readIdSet(CHRONICLE_RW_KEY))
  const ownedRuneNames = ref(readIdSet(OWNED_RUNES_KEY))

  const toggleCollectedRune = (id) => {
    const next = new Set(collectedRuneIds.value)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    collectedRuneIds.value = next
    writeIdSet(CHRONICLE_RUNES_KEY, next)
  }

  const toggleCollectedRuneword = (id) => {
    const next = new Set(collectedRunewordIds.value)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    collectedRunewordIds.value = next
    writeIdSet(CHRONICLE_RW_KEY, next)
  }

  const toggleOwnedRune = (name) => {
    const next = new Set(ownedRuneNames.value)
    if (next.has(name)) next.delete(name)
    else next.add(name)
    ownedRuneNames.value = next
    writeIdSet(OWNED_RUNES_KEY, next)
  }

  const selectOwnedPreset = (preset) => {
    let next = new Set()
    if (preset === 'low') {
      next = new Set(runes.filter((r) => r.tier === 'low').map((r) => r.name))
    } else if (preset === 'low-mid') {
      next = new Set(runes.filter((r) => r.tier !== 'high').map((r) => r.name))
    } else if (preset === 'all') {
      next = new Set(runes.map((r) => r.name))
    }
    ownedRuneNames.value = next
    writeIdSet(OWNED_RUNES_KEY, next)
  }

  // Matcher computation: Craftable now vs Missing 1 unique rune
  const matcherResults = computed(() => {
    const owned = ownedRuneNames.value
    if (owned.size === 0) {
      return { craftable: [], almostReady: [] }
    }

    const craftable = []
    const almostReady = []

    for (const rw of runewords) {
      const missingRunes = [...new Set(rw.runes.filter((r) => !owned.has(r)))]
      if (missingRunes.length === 0) {
        craftable.push(rw)
      } else if (missingRunes.length === 1) {
        almostReady.push({ runeword: rw, missingRune: missingRunes[0] })
      }
    }

    return { craftable, almostReady }
  })

  const runeProgress = computed(() => ({
    collected: collectedRuneIds.value.size,
    total: runes.length,
    percent: Math.round((collectedRuneIds.value.size / runes.length) * 100),
  }))

  const runewordProgress = computed(() => ({
    collected: collectedRunewordIds.value.size,
    total: runewords.length,
    percent: Math.round((collectedRunewordIds.value.size / runewords.length) * 100),
  }))

  return {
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
  }
}
