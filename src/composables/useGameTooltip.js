/**
 * Global Diablo II In-Game Hover Tooltip state (Wowhead / Diablo2.io style)
 * Supports hovering any Rune or Runeword across the entire Codex on pointer devices.
 */
import { reactive, readonly } from 'vue'
import { runes } from '../data/runes.js'
import { runewords } from '../data/runewords.js'

const runeByName = new Map(runes.map((r) => [r.name.toLowerCase(), r]))
const rwByName = new Map(runewords.map((rw) => [rw.name.toLowerCase(), rw]))

const state = reactive({
  visible: false,
  kind: '', // 'rune' | 'runeword'
  entity: null,
  x: 0,
  y: 0,
})

function canHover() {
  if (typeof window === 'undefined') return false
  return Boolean(window.matchMedia?.('(hover: hover) and (pointer: fine)').matches)
}

function updateCoords(e) {
  if (!e) return
  const pad = 18
  const maxW = 348
  const maxH = 420
  const vw = window.innerWidth || 1280
  const vh = window.innerHeight || 800

  let nextX = e.clientX + pad
  let nextY = e.clientY + pad

  if (nextX + maxW > vw - 12) {
    nextX = Math.max(12, e.clientX - maxW - pad)
  }
  if (nextY + maxH > vh - 12) {
    nextY = Math.max(12, vh - maxH - 12)
  }

  state.x = nextX
  state.y = nextY
}

export function useGameTooltip() {
  function showRuneTooltip(event, runeOrName) {
    if (!canHover()) return
    const target =
      typeof runeOrName === 'string'
        ? runeByName.get(runeOrName.toLowerCase())
        : runeOrName
    if (!target) return
    state.kind = 'rune'
    state.entity = target
    state.visible = true
    updateCoords(event)
  }

  function showRunewordTooltip(event, rwOrName) {
    if (!canHover()) return
    const target =
      typeof rwOrName === 'string'
        ? rwByName.get(rwOrName.toLowerCase())
        : rwOrName
    if (!target) return
    state.kind = 'runeword'
    state.entity = target
    state.visible = true
    updateCoords(event)
  }

  function moveTooltip(event) {
    if (!state.visible) return
    updateCoords(event)
  }

  function hideTooltip() {
    state.visible = false
  }

  return {
    tooltipState: readonly(state),
    showRuneTooltip,
    showRunewordTooltip,
    moveTooltip,
    hideTooltip,
  }
}
